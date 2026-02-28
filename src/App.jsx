import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddBlog from "./Components/AddBlog";
import BlogDetails from "./Components/BlogDetails";
import BlogList from "./Components/Bloglist";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddBlog />} />
        <Route path="/blogs" element={<BlogList/>} />
        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;