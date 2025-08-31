import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connectDB.js";
import todoRouter from "./router/todoRouter.js";
import cors from "cors"

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
connectDB();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET","PUT","POST","PATCH","DELETE"],
  credentials: true
}))

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.use("/api/todo", todoRouter);

app.listen(PORT, () => console.log("Server is live at port", PORT));
