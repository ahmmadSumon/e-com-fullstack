import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;
if (!MONGODB_URI) throw new Error("MONGODB_URI not set");

declare global {
  // eslint-disable-next-line no-var
  var _mongo: { conn?: typeof mongoose | null; promise?: Promise<typeof mongoose> | null };
}

// Use global cache to avoid multiple connections during hot reload (Next.js)
const globalAny = global as any;
if (!globalAny._mongo) globalAny._mongo = { conn: null, promise: null };

export  async function connectDB() {
  // ✅ If already connected
  if (globalAny._mongo.conn) {
    console.log("✅ Using existing MongoDB connection");
    return globalAny._mongo.conn;
  }

  // ✅ If not connected yet, start connecting
  if (!globalAny._mongo.promise) {
    console.log("🕓 Connecting to MongoDB...");
    globalAny._mongo.promise = mongoose.connect(MONGODB_URI).then((mongooseInstance) => {
      console.log("✅ MongoDB connected successfully");
      return mongooseInstance;
    }).catch((error) => {
      console.error("❌ MongoDB connection failed:", error);
      throw error;
    });
  }

  globalAny._mongo.conn = await globalAny._mongo.promise;
  return globalAny._mongo.conn;
}
