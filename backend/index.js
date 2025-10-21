// Packages
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";

// Routes
import routes from "./routes/index.js";

// Controllers
import errorController from "./controllers/error.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(morgan("dev"));

// db connection
app.use(express.json());

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Welcome to UnTask API",
  });
});

// Routes
app.use("/api-v1", routes);

// error middlware
app.use(errorController.get404);
app.use(errorController.get500);

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log(`DB Connected successfully`))
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.log(err));
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });
