import PostCard from "./PostCard";
import axiosInstance from "../api/axiosInstance";

const ShowAllPosts = ({ posts, refreshPosts }: any) => {

  const handleDelete = async (id: string) => {
    await axiosInstance.delete(`/posts/${id}`);
    refreshPosts();
  };

  const handleEdit = async (post: any) => {
    const newText = prompt("Enter updated text:", post.text);
    if (!newText) return;

    await axiosInstance.put(`/posts/${post._id}`, { text: newText });
    refreshPosts();
  };

  return (
    <div className="posts-container">
  <h1>Your Posts</h1>

  {posts.map((item: any) => (
    <PostCard
      key={item._id}
      post={item}
      onDelete={() => handleDelete(item._id)}
      onEdit={() => handleEdit(item)}
    />
  ))}
</div>

  );
};

export default ShowAllPosts;
