import express from "express";
import { getPostById } from "../controllers/postsController.js";

const router = express.Router();

router.get("/:id", getPostById);

export default router;
