const mongoose = require('mongoose');

const connectDB = async () => {
  const localFallback = 'mongodb://127.0.0.1:27017/taskdb';
  let uri = process.env.MONGO_URI;

  if (!uri || uri.includes('<') || uri.includes('>') || uri.toLowerCase().includes('your_password')) {
    console.warn(
      'MONGO_URI is not set to a valid Atlas connection string. Falling back to local MongoDB for development.'
    );
    uri = localFallback;
  }

  const connectWithUri = async (connectionString) => {
    await mongoose.connect(connectionString, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connected to ${connectionString.startsWith('mongodb+srv') ? 'Atlas' : 'local MongoDB'}`);
  };

  try {
    await connectWithUri(uri);
  } catch (error) {
    const shouldFallback =
      uri.startsWith('mongodb+srv') &&
      (error.message.includes('querySrv') || error.message.includes('ENOTFOUND') || error.message.includes('ECONNREFUSED'));

    if (shouldFallback) {
      console.warn(
        'Atlas connection failed, falling back to local MongoDB at mongodb://127.0.0.1:27017/taskdb.'
      );
      try {
        await connectWithUri(localFallback);
        return;
      } catch (localError) {
        throw new Error(
          `Atlas connection failed: ${error.message}. Local MongoDB fallback also failed: ${localError.message}`
        );
      }
    }

    if (error.message.includes('querySrv')) {
      throw new Error(
        'Failed to resolve Atlas cluster DNS. If you are using a local MongoDB server, update MONGO_URI in server/.env to mongodb://127.0.0.1:27017/taskdb.'
      );
    }

    throw error;
  }
};

module.exports = { connectDB };
