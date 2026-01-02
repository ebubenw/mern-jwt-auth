import mongoose from "mongoose";
import { MONGO_URI } from "../constants/env.js";

const connectToDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("connected to mongodb");
  } catch (err) {
    console.log("could not connect to the database", err);
    process.exit(1);
  }
};

export default connectToDatabase;
