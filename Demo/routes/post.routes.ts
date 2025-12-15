import { Router } from "express";
import { createPost, deletePost, getMyPosts, updatePost } from "../controllers/postController.ts";
import { AuthMiddleware } from "../middleware/authMiddleware.ts";

const router = Router();

router.post("/create", AuthMiddleware, createPost);
router.get("/myposts", AuthMiddleware, getMyPosts);
router.delete("/:id", AuthMiddleware, deletePost);
router.put("/:id", AuthMiddleware, updatePost);

export default router;
