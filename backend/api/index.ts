import app from "../src/app.js";
import connectToDatabase from "../src/config/db.js";

// Cache the database connection
let isConnected = false;

import type { Request, Response } from "express";

const handler = async (req: Request, res: Response) => {
  if (!isConnected) {
    await connectToDatabase();
    isConnected = true;
  }
  
  // Vercel serverless functions handle the request/response automatically
  // when passed an Express app.
  return app(req, res);
};

export default handler;
