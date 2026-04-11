import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminProductProjectForm = () => {
  const [products, setProducts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState("Project");
  const [name, setName] = useState("");
  
  const fetchListings = async () => {
    try {
      const [productRes, projectRes] = await Promise.all([
        axios.get("/api/listings/product"),
        axios.get("/api/listings/project"),
      ]);
      setProducts(productRes.data);
      setProjects(projectRes.data);
    } catch (error) {
      console.error("Error fetching listings:", error.message);
    }
  };

  useEffect(() => {
    fetchListings();
    console.log(projects, products);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/listings", { category, name });
      alert("Listing added!");
      setName("");
      fetchListings(); //Refresh after adding
    } catch (error) {
      alert("Error adding listing");
    }
  };

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Project">Project</option>
            <option value="Product">Product</option>
          </select>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <button type="submit">Add</button>
        </form>

        <hr />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "40px",
            padding: "20px",
          }}
        >
          {/* Project Section */}
          <div style={{ flex: 1 }}>
            <h2>PROJECT</h2>
            <ol>
              {projects.map((item) => (
                <li key={item._id}>{item.name}</li>
              ))}
            </ol>
          </div>

          {/* Product Section */}
          <div style={{ flex: 1 }}>
            <h2>PRODUCT</h2>
            <ol>
              {products.map((item) => (
                <li key={item._id}>{item.name}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminProductProjectForm;
