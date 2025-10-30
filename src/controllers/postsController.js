import pool from "../db/index.js";

export const getPostById = async (req, res) => {
  const postId = req.params.id;

  try {
    const [rows] = await pool.query("SELECT * FROM blog_posts WHERE id = ?", [postId]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }

    res.status(200).json(rows[0]);
  } catch (err) {
    console.error("Database query failed:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
