import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import Router from "./router/userRouter.js";
import mongoose from "mongoose";
import User from "./models/userModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const mongooseUrl =
  process.env.MONGO_URI || "mongodb://localhost:27017/crud-backend-db";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.render("index", { users, foundUser: null, updatedUser: null });
  } catch (error) {
    res.status(500).send("Error fetching users");
  }
});

app.use("/user", Router);

const startServer = async () => {
  try {
    await mongoose.connect(mongooseUrl);
    console.log("database connected sucessfully");
    app.listen(PORT, () => {
      console.log(`Server running`);
    });
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
startServer();

