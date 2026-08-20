import mongoose from 'mongoose';

const connectDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error(
        'MONGODB_URI is not defined in environment variables. Please add it to your .env file.'
      );
    }

    const conn = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`
    ╔════════════════════════════════════════╗
    ║   📦 Database Connected Successfully   ║
    ║                                        ║
    ║   Host: ${conn.connection.host}        ║
    ║   DB: ${conn.connection.name}          ║
    ╚════════════════════════════════════════╝
    `);

    return conn;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

const disconnectDatabase = async () => {
  try {
    await mongoose.disconnect();
    console.log('Database disconnected successfully');
  } catch (error) {
    console.error('Error disconnecting database:', error);
    process.exit(1);
  }
};

export { connectDatabase, disconnectDatabase };
