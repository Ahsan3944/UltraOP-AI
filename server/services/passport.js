import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { pool } from './db.js';
import bcrypt from 'bcrypt';
import shortid from 'shortid';
import crypto from 'crypto';

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const res = await pool.query('SELECT id, google_sub, display_name, email, picture_url FROM users WHERE id = $1', [id]);
    const user = res.rows[0];
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: '/auth/google/callback',
      proxy: true,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let res = await pool.query('SELECT * FROM users WHERE google_sub = $1', [profile.id]);
        let user = res.rows[0];

        if (user) {
          // User exists, update tokens and last login
          await pool.query(
            'UPDATE users SET google_access_token = $1, google_refresh_token = $2, last_login_at = NOW() WHERE id = $3',
            [accessToken, refreshToken, user.id]
          );
           console.log('Existing user logged in:', profile.displayName);
        } else {
          // User doesn't exist, create them
          res = await pool.query(
            'INSERT INTO users (google_sub, display_name, email, picture_url, google_access_token, google_refresh_token, last_login_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING *',
            [profile.id, profile.displayName, profile.emails[0].value, profile.photos[0].value, accessToken, refreshToken]
          );
          user = res.rows[0];
          console.log('New user created:', user.display_name);

          // Provision API credentials for the new user
          const clientId = `uop_${shortid.generate()}`;
          const apiKey = crypto.randomBytes(24).toString('hex'); // Plaintext key to show user once
          const apiKeyHash = await bcrypt.hash(apiKey, 10); // Hashed key to store securely

          await pool.query(
            'INSERT INTO api_credentials (user_id, client_id, api_key_hash) VALUES ($1, $2, $3)',
            [user.id, clientId, apiKeyHash] // Securely store only the hash
          );
          
          // Temporarily attach the new key to the user object for the initial session
          // so the frontend can display it on the first login.
          user.newlyGeneratedApiKey = apiKey;

          console.log(`API credentials provisioned for ${user.display_name}`);
        }
        
        done(null, user);
      } catch (err) {
        done(err, null);
      }
    }
  )
);
