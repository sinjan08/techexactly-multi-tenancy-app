import dotenv from "dotenv";
import app from "./app";
import { connectDB } from "./config/mongodb.config";


dotenv.config();

const PORT = process.env.PORT || 5000;
const APP_NAME = process.env.APP_NAME || "TechExactly";

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 ${APP_NAME} Server running on port ${PORT}`);
    console.log(`🌐 App url: http://localhost:${PORT}`);
  });
};

startServer();