import mongoose from "mongoose";

interface IPost {
  text: string;
  userId: mongoose.Schema.Types.ObjectId;
}

const postSchema = new mongoose.Schema<IPost>({
  text: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

const Post = mongoose.model<IPost>("Post", postSchema);

export default Post;
