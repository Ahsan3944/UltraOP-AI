import express from 'express';
import passport from 'passport';

const router = express.Router();

// Route to start the Google OAuth flow
router.get('/google', passport.authenticate('google', {
  scope: ['profile', 'email'],
}));

// Callback route that Google redirects to after user consent
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    // Successful authentication, redirect to the frontend dashboard or home.
    res.redirect('/');
  }
);

// Route to log out the user
router.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

export default router;
