import Post from "../models/post.model.ts";
import type { Request, Response } from "express";

export const createPost = async (req: Request, res: Response) => {
  try {
    const Createpost = await Post.create({
      text: req.body.text,
      userId: req.user!.id,
    });

    res.status(201).json({
      message: "Post created!",
      post: Createpost,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to create post" });
  }
};

export const getMyPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find({ userId: req.user!.id });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  try {
    const postId = req.params.id;

    const deletedPost = await Post.findOneAndDelete({
      _id: postId,
      userId: req.user!.id,
    });

    if (!deletedPost) {
      return res.status(404).json({ msg: "Post not found or unauthorized" });
    }

    res.status(200).json({ msg: "Post deleted", post: deletedPost });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete post" });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const postId = req.params.id;        
    const userId = req.user!.id;         

    const updated = await Post.findOneAndUpdate(
      { _id: postId, userId: userId },   
      { $set: req.body },                
      { new: true }                      
    );

    if (!updated) {
      return res.status(404).json({
        message: "Post not found or you are not allowed to edit this post",
      });
    }

    res.status(200).json(updated);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};
