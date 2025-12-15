
interface Props {
  post: any;
  onDelete: (id: string) => void;
  onEdit: (post: any) => void;
}

const PostCard = ({ post, onDelete, onEdit }: Props) => {
  return (
    <div className="post-card">
      <h3 className="post-text">{post.text}</h3>

      <button 
        onClick={() => onEdit(post)} 
        className="post-btn edit">
        Edit
      </button>

      <button 
        onClick={() => onDelete(post._id)} 
        className="post-btn delete"
      >
        Delete
      </button>
    </div>
  );
};

export default PostCard;
