const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;

module.exports = function (passport) {
    // Google OAuth Strategy
    passport.use(new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: 'https://techvault-assignment-3.onrender.com/auth/google/callback'
    }, (accessToken, refreshToken, profile, done) => {
        const user = {
            id: profile.id,
            displayName: profile.displayName,
            provider: 'Google'
        };
        return done(null, user);
    }));

    // GitHub OAuth Strategy
    passport.use(new GitHubStrategy({
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: 'https://techvault-assignment-3.onrender.com/auth/github/callback'
    }, (accessToken, refreshToken, profile, done) => {
        const user = {
            id: profile.id,
            displayName: profile.displayName || profile.username,
            provider: 'GitHub'
        };
        return done(null, user);
    }));

    // Save user info in the session
    passport.serializeUser((user, done) => {
        done(null, user);
    });

    // Retrieve user info from the session
    passport.deserializeUser((user, done) => {
        done(null, user);
    });
};