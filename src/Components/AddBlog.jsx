import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function AddBlog() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    category: "",
    title: "",
    blogger_name: "",
    image: "",
    description: ""
  });

  const [error, setError] = useState({});

  const validate = () => {
    let err = {};

    if (!form.category) {
      err.category = "Category required"
    };

    if (form.title.length < 3) {
      err.title = "Min 3 characters required";
    }

    if (form.blogger_name.length < 3) {
      err.blogger_name = "Min 3 characters required";
    }

    if (!form.image) {
      err.image = "Image link required";
    }
    if (form.description.length < 3) {
      err.description = "Min 3 characters required";
    }

    setError(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      await axios.post("http://localhost:3001/blogs", form);
      navigate("/blogs");
    }
  };

  return (
    <div className="container">
      <h2 className="text-center mt-5">Add Blog</h2>

      <div className="box d-flex align-items-center justify-content-center">
        <div className="blogbox">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label pb-2">Category:  </label>
              <select className="form-select" name="category" onChange={handleChange}>
                <option value="">Select Category</option>
                <option>Entertainment</option>
                <option>Technology</option>
                <option>Sports</option>
                <option>Business</option>
                <option>Health</option>
                <option>Science</option>
              </select>
              <p style={{ color: "red" }}>{error.category}</p>
            </div>

            <div className="mb-3">
              <label className="form-label pb-2">Title : </label>
              <input type="text" className="form-control" name="title" placeholder="Title" onChange={handleChange} />
              <p style={{ color: "red" }}>{error.title}</p>
            </div>

            <div className="mb-3">
              <label className="form-label pb-2">Blogger Name : </label>
              <input type="text" className="form-control" name="blogger_name" placeholder="Blogger Name" onChange={handleChange} />
              <p style={{ color: "red" }}>{error.blogger_name}</p>
            </div>

            <div className="mb-3">
              <label className="form-label pb-2"> Image :</label>
              <input type="text" className="form-control" name="image" placeholder="Image URL" onChange={handleChange} />
              <p style={{ color: "red" }}>{error.image}</p>
            </div>

            <div className="mb-3">
              <label className="form-label pb-2">Description : </label>
              <div className="form-floating">
                <textarea className="form-control" name="description" placeholder="Description" onChange={handleChange} id="floatingTextarea"></textarea>
                <p style={{ color: "red" }}>{error.description}</p>
              </div>
            </div>
            {/* <Link to={"/blogs"}> */}
              <button className="btn btn-primary" type="submit">Submit</button>
            {/* </Link> */}
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddBlog;

