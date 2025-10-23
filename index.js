// Week 2 Exercise - MongoDB CRUD Operations

const { MongoClient } = require("mongodb");

// Connection string for MongoDB Compass (local)
const uri = "mongodb://127.0.0.1:27017";

// Create a new MongoClient
const client = new MongoClient(uri);

// Sample driver data
const drivers = [
  { name: "John Doe", rating: 4.5, available: true },
  { name: "Jane Smith", rating: 4.8, available: true },
  { name: "Ali Hassan", rating: 4.2, available: false },
  { name: "Mary Lee", rating: 4.6, available: true }
];

async function run() {
  try {
    await client.connect(); // connect to MongoDB
    console.log("✅ Connected to MongoDB");

    const db = client.db("driverDB"); // your database
    const collection = db.collection("drivers"); // your collection

    // INSERT (Create)
    await collection.insertMany(drivers);
    console.log("✅ Drivers inserted successfully");

    // QUERY (Read)
    const result = await collection.find({ rating: { $gte: 4.5 } }).toArray();
    console.log("\n⭐ Drivers with rating >= 4.5:");
    console.log(result);

    // UPDATE
    await collection.updateOne({ name: "John Doe" }, { $inc: { rating: 0.1 } });
    console.log("\n🔧 Increased John Doe’s rating by 0.1");

    // DELETE
    await collection.deleteMany({ available: false });
    console.log("\n🗑 Deleted unavailable drivers");
  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
    console.log("\n🔒 Connection closed");
  }
}

run();
