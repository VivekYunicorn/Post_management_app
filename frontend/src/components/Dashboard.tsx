import axiosInstance from "../api/axiosInstance";
import { useNavigate } from 'react-router-dom';
import Post from "./Post";
import ShowAllPosts from "./ShowAllPosts";
import { useEffect, useState } from "react";
import './Dashboard.css'
const Dashboard = () => {
    const navigate = useNavigate();

    const handlerun= async()=>{
        try{
            const res = await axiosInstance.get("/api/logout");
            alert(res.data.message);
            navigate("/login");
        }
        catch(err){
            console.log(err)
        }
    }

     const [posts, setPosts] = useState<any[]>([]);

  const fetchPosts = async () => {
    const res = await axiosInstance.get("/posts/myposts");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (

    <div className="dashboard">
  <div className="dash-header">
    <h1>Dashboard</h1>
    <button className="logout-btn" onClick={handlerun}>Logout</button>
  </div>

  <Post refreshPosts={fetchPosts} />
  <ShowAllPosts posts={posts} refreshPosts={fetchPosts} />
</div>

  )
}

export default Dashboard