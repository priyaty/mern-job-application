import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
// import { nanoid } from "nanoid";
import jobRouter from "./routes/jobRouter.js";
import authRouter from "./routes/authRouter.js";
import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config();

// Implement security practices
// const allowedOrigins = [
//   "http://localhost:3000", // Allow local frontend (for development)
//   "https://mern-job-application-three.vercel.app/", // Update once frontend is hosted
// ];

// const corsOptions = {
//   // origin: 'http://localhost:3000', // Replace with your frontend URL
//   // origin: process.env.NODE_ENV === 'production' ? 'some_url.com' : 'http://localhost:3000', // Replace with your frontend URL
//   // origin: function (origin, callback) {
//   //   if (!origin || allowedOrigins.includes(origin)) {
//   //     callback(null, true);
//   //   } else {
//   //     callback(new Error("Not allowed by CORS"));
//   //   }
//   // },
//   origin: process.env.NODE_ENV === "production" 
//     ? "https://mern-job-application-three.vercel.app" 
//     : "http://localhost:3000",
//   credentials: true, // This is important to allow cookies to be sent
//   allowedHeaders: ["Content-Type", "Authorization"], // ✅ Explicitly allow headers
//   methods: ["GET", "POST", "PUT", "DELETE"] // ✅ Allow necessary methods
// };

const corsOptions = {
  // origin: 'http://localhost:3000', // Replace with your frontend URL
  // origin: process.env.NODE_ENV === 'production' ? 'some_url.com' : 'http://localhost:3000', // Replace with your frontend URL
  // origin: function (origin, callback) {
  //   if (!origin || allowedOrigins.includes(origin)) {
  //     callback(null, true);
  //   } else {
  //     callback(new Error("Not allowed by CORS"));
  //   }
  // },
  // origin: "https://mern-job-application-three.vercel.app",
  origin: process.env.NODE_ENV === 'production' ? 'https://mern-job-application-three.vercel.app' : 'http://localhost:3000',
  credentials: true, // This is important to allow cookies to be sent
  allowedHeaders: ["Content-Type", "Authorization"], // ✅ Explicitly allow headers
};

const app = express();
app.use(cors(corsOptions));
app.use(cookieParser());
app.use((req, res, next) => {
  next();
});
app.use(express.json());

// app.set("trust proxy", 1);    // For Render

// export let jobs = [
//   { id: nanoid(), companyName: "apple", role: "front-end" },
//   { id: nanoid(), companyName: "google", role: "back-end" },
// ];

// app.get('/api/v1/jobs', getJobs);
// app.post('/api/v1/jobs', postJob)

app.use("/api/v1/jobs", jobRouter);
app.use("/api/v1/user", authRouter);

app.use("*", (req, res) => {
  res.status(404).json({ msg: "not found" });
});

app.use((err, req, res, next) => {
  res.status(500).json({ msg: "something went wrong" });
});

try {
  await mongoose.connect(process.env.MONGO_URL);
  app.listen(4000, () => {
    console.log("yeah, I am listening");
  });
} catch (error) {
  console.log(error);
  process.exit(1);
}
