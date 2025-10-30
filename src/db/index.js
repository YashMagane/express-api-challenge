import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const dbUrl = new URL(process.env.DATABASE_URL);

const pool = mysql.createPool({
  host: dbUrl.hostname,
  user: dbUrl.username,
  password: dbUrl.password,
  database: dbUrl.pathname.replace("/", ""),
  port: dbUrl.port || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export async function testAuthorsQuery() {
  try {
    const [rows] = await pool.query("SELECT * FROM authors");
    console.log("Authors from database:", rows);
  } catch (err) {
    console.error("Query failed:", err.message);
  }
}

export async function testPostsQuery() {
  try {
    const [rows] = await pool.query("SELECT * FROM blog_posts");
    console.log("Blog posts from database:", rows);
  } catch (err) {
    console.error("Query failed:", err.message);
  }
}

export default pool;
