const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/user');

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value?.toLowerCase();

        if (!email) {
          return done(new Error('Google account has no email'), null);
        }

        // Pehle googleId se dhundo
        let user = await User.findOne({ googleId: profile.id });

        if (user) {
          return done(null, user);
        }

        // Agar googleId se nahi mila, email se dhundo (existing local account ho sakta hai)
        user = await User.findOne({ email });

        if (user) {
          // Existing account ko Google se link karo
          user.googleId = profile.id;
          user.profilePicture = user.profilePicture || profile.photos?.[0]?.value;
          user.isVerified = true; // Google email pehle se verified hoti hai

          if (!user.authProviders.includes('google')) {
            user.authProviders.push('google');
          }

          await user.save();
          return done(null, user);
        }

        // Naya user banao
        const newUser = await User.create({
          name: profile.displayName,
          email,
          googleId: profile.id,
          profilePicture: profile.photos?.[0]?.value,
          isVerified: true,
          authProviders: ['google'],
        });

        return done(null, newUser);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

module.exports = passport;