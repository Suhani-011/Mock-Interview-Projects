import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await axios.get("http://localhost:3001/blogs");
    setBlogs(res.data);
  };

  const filteredBlogs = filter
    ? blogs.filter((b) => b.category === filter)
    : blogs;

  return (
    <div style={{ textAlign: "center" }}>
      <h2 className="mt-5">All Blogs</h2>
      <div className="d-flex align-items-center justify-content-center">
        
        <select onChange={(e) => setFilter(e.target.value)} className="form-select w-25">
          <option value="">All Categories</option>
          <option>Entertainment</option>
          <option>Technology</option>
          <option>Sports</option>
          <option>Business</option>
          <option>Health</option>
          <option>Science</option>
        </select>
      </div>

      <div className="d-flex align-items-center justify-content-center">
        {filteredBlogs.map((blog) => (
          <div key={blog.id}>
            <img src={blog.image} alt="" className="img-fluid" />
            <h4>{blog.title}</h4>
            <p>{blog.description}</p>
            <Link to={"/blog/${blog.id}"}>Read More</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogList;