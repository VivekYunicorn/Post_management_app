import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

const Post = ({ refreshPosts }: { refreshPosts: () => void }) => {
  const [post, setPost] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await axiosInstance.post("/posts/create", { text: post });

    setPost("");

    refreshPosts(); 
  };

  return (
    <div className="post-form">
  <h3>Create New Post</h3>

  <form onSubmit={handleSubmit}>
    <input
      className="post-input"
      type="text"
      placeholder="Enter your post"
      value={post}
      onChange={(e) => setPost(e.target.value)}
    />

    <button className="post-submit" type="submit">
      Submit
    </button>
  </form>
</div>

  );
};

export default Post;
