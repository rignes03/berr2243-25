<<<<<<< HEAD
// Week 2 Lab - MongoDB CRUD Operations

const { MongoClient } = require("mongodb");

// MongoDB connection (local)
const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

// Sample drivers
const driversList = [
  { name: "John Doe", rating: 4.5, available: true },
  { name: "Jane Smith", rating: 4.8, available: true },
  { name: "Ali Hassan", rating: 4.2, available: false },
  { name: "Mary Lee", rating: 4.6, available: true }
];

async function runLab() {
  try {
    await client.connect();
    console.log("Connected to MongoDB 👍");

    const db = client.db("driverDB");
    const drivers = db.collection("drivers");

    // Only insert if collection is empty
    const existing = await drivers.countDocuments();
    if (existing === 0) {
      await drivers.insertMany(driversList);
      console.log("Drivers added ✅");
    } else {
      console.log("Drivers already in DB, skipping insert");
    }

    // Show drivers with rating >= 4.5
    const topDrivers = await drivers.find({ rating: { $gte: 4.5 } }).toArray();
    console.log("\nDrivers with rating >= 4.5:");
    console.table(topDrivers);

    // Ensure John Doe starts at 4.5, then increase to 4.6
    await drivers.updateOne(
      { name: "John Doe" },
      { $set: { rating: 4.5 } }
    );
    await drivers.updateMany(
      { rating: { $gte: 4.5 } },
      { $inc: { rating: 0.1 } }
    ); 

    // Fetch and round for display
    const john = await drivers.findOne({ name: "John Doe" });
    john.rating = Number(john.rating.toFixed(1));
    console.log("\nJohn Doe after rating bump:");
    console.log(john);

    // Remove drivers who aren’t available
    const removed = await drivers.deleteMany({ available: false });
    console.log(`\nRemoved ${removed.deletedCount} unavailable driver(s) 🗑`);

  } catch (err) {
    console.error("Oops, something went wrong:", err);
  } finally {
    await client.close();
    console.log("\nMongoDB connection closed 🔒");
  }
}

runLab();
=======
const { MongoClient } = require('mongodb');

async function main() {
    //Replace <connection-string> with your MongoDB URI
    const uri = "mongodb://localhost:27017"
    const client = new MongoClient(uri);

    console.time("MongoDB Connection Time"); // Start time tracking

    try {
        
        await client.connect();        
        console.log("Connected to MongoDB!");
        console.timeEnd("MongoDB Connection Time"); // End time tracking

        const db = client.db ("testDB");
        const collection = db.collection("users");

        //Insert a document
        await collection.insertOne({name: "Rignes", age: 2002});
        console.log ("Document inserted!");

       //Query the document
       const result = await collection.findOne({ name: "Rignes" });
       console.log("Query result:", result);
    } catch (err)  {
        console.error("Error:", err);
    } finally{
        await client.close();
    }
}

main();
>>>>>>> a6a93491ef5febb0a55dbfe3bd8f544d1b362f68
