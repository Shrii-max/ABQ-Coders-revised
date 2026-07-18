require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
  });
});
console.log('CLIENT_ID:', process.env.GOOGLE_CLIENT_ID);
console.log('CALLBACK:', process.env.GOOGLE_CALLBACK_URL);