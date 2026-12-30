import mongoose from "mongoose";

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const CONNECTION_STRING = process.env.CONNECTION_STRING as string;

export const connectDB = async () => {
  try {
    await mongoose.connect(CONNECTION_STRING);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  } 
}



// import mongoose from "mongoose";
// import dns from "node:dns";

// dns.setServers(["8.8.8.8", "1.1.1.1"]);

// const CONNECTION_STRING = process.env.CONNECTION_STRING;

// if (!CONNECTION_STRING) {
//   throw new Error("CONNECTION_STRING is missing in .env.local");
// }

// export const connectDB = async () => {
//   try {
//     if (mongoose.connection.readyState === 1) {
//       return;
//     }

//     await mongoose.connect(CONNECTION_STRING);

//     console.log("Connected to MongoDB successfully");
//   } catch (error) {
//     console.error("Error connecting to MongoDB:", error);
//     throw error;
//   }
// };
