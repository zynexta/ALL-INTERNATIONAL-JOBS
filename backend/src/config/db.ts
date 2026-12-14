import mongoose from 'mongoose';
import { env } from './env';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var __mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = globalThis.__mongooseCache || {
  conn: null,
  promise: null,
};
globalThis.__mongooseCache = cached;

export const connectDB = async (): Promise<typeof mongoose> => {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  try {
    mongoose.set('strictQuery', true);
    if (!cached.promise) {
      cached.promise = mongoose
        .connect(env.mongodbUri, {
          bufferCommands: false,
        })
        .then((conn) => {
          console.log(`MongoDB Connected: ${conn.connection.host}`);
          return conn;
        });
    }

    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    console.error('MongoDB connection error:', error);
    if (!process.env.VERCEL) {
      process.exit(1);
    }
    throw error;
  }
};
