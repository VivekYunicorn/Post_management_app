import express  from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.ts";
import userRouter from './routes/userRoutes.ts'
import postRoutes from './routes/post.routes.ts'

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

connectDB();

app.get("/", (req, res) => {
  res.send("Hello from server");
});

app.use("/api", userRouter);
app.use("/posts", postRoutes);

app.listen(3000, () => {
  console.log("server is running on port 3000...");
});
