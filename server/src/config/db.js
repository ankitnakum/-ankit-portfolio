import mongoose from 'mongoose';

let usingMongo = false;

export function isMongoConnected() {
  return usingMongo && mongoose.connection.readyState === 1;
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.log('[DB] No MONGODB_URI provided — running with persistent local JSON store.');
    usingMongo = false;
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    usingMongo = true;
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.host}`);
    return true;
  } catch (err) {
    console.warn(`[DB] MongoDB unavailable (${err.message}) — falling back to local JSON store.`);
    usingMongo = false;
    return false;
  }
}
