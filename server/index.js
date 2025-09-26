import express from 'express';
import dotenv from 'dotenv';
import passport from 'passport';
import cookieSession from 'cookie-session';
import authRoutes from './routes/authRoutes.js';
import apiRoutes from './routes/apiRoutes.js';
import './services/passport.js'; // This configures the passport strategy

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(
  cookieSession({
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    keys: [process.env.COOKIE_KEY],
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRoutes);
app.use('/api/v1', apiRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
