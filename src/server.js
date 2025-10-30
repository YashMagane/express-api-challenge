import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import testRoutes from "./routes/testRoutes.js";
import pool, { testAuthorsQuery, testPostsQuery } from "./db/index.js";
import postsRoutes from "./routes/postsRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/", testRoutes);
try {
  const [rows] = await pool.query("SELECT NOW() AS currentTime");
  console.log("Database connected! Current time:", rows[0].currentTime);
} catch (err) {
  console.error("Database connection failed:", err.message);
}

try {
  const [rows] = await pool.query("SELECT NOW() AS currentTime");
  console.log("Database connected! Current time:", rows[0].currentTime);

  await testAuthorsQuery();
  await testPostsQuery();

} catch (err) {
  console.error("Database connection failed:", err.message);
}

app.use("/posts", postsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
