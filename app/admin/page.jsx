"use client";

import { useState, useEffect } from "react";

import { CldUploadWidget } from "next-cloudinary";

const AdminPage = () => {
  const [productsCount, setProductsCount] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    const fetchProductsCount = async () => {
      try {
        const res = await fetch("/api/products");
        const { products } = await res.json();
        setProductsCount(products.length);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product count:", error);
      }
    };

    fetchProductsCount();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newProduct = {
      name: formData.get("name"),
      description: formData.get("description"),
      price: parseFloat(formData.get("price")),
    };

    try {
      // Upload image to the backend
      const imageData = new FormData();
      imageData.append("file", imageFile);

      const imageRes = await fetch("/api/upload", {
        method: "POST",
        body: imageData,
      });

      if (!imageRes.ok) {
        throw new Error("Failed to upload image");
      }

      const { imageUrl } = await imageRes.json();
      newProduct.img = imageUrl;

      // Save product with image URL to the database
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (res.ok) {
        alert("Product added successfully!");
        setProductsCount((prev) => prev + 1);
        setShowForm(false);
      } else {
        alert("Failed to add product");
      }
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 sm:p-10">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6 sm:p-10">
        <h1 className="text-2xl font-bold mb-6 text-green-700">
          Admin Dashboard
        </h1>

        <div className="mb-8">
          {!loading ? (
            <p className="text-lg font-medium text-gray-700">
              Total Products:{" "}
              <span className="text-green-700 font-bold">{productsCount}</span>
            </p>
          ) : (
            <p className="text-lg font-medium text-gray-700">Loading...</p>
          )}
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="bg-green-700 text-white py-2 px-4 rounded-md hover:bg-green-800 transition-colors"
        >
          Add New Product
        </button>

        {showForm && (
          <form
            onSubmit={handleAddProduct}
            className="mt-6 bg-gray-50 p-4 rounded-lg shadow-md space-y-4"
          >
            <div>
              <label htmlFor="name" className="block font-medium text-gray-700">
                Product Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-green-700"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="block font-medium text-gray-700"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows="3"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-green-700"
              ></textarea>
            </div>

            <div>
              <label
                htmlFor="price"
                className="block font-medium text-gray-700"
              >
                Price
              </label>
              <input
                type="number"
                id="price"
                name="price"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-green-700"
              />
            </div>

            <div>
              <label htmlFor="img" className="block font-medium text-gray-700">
                Product Image
              </label>
              {/* <input
                type="file"
                id="img"
                name="img"
                accept="image/*"
                required
                onChange={(e) => setImageFile(e.target.files[0])}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-green-700"
              /> */}

              <CldUploadWidget uploadPreset="<Your Upload Preset>">
                {({ open }) => {
                  return (
                    <button onClick={() => open()}>Upload an Image</button>
                  );
                }}
              </CldUploadWidget>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-700 text-white py-2 px-4 rounded-md hover:bg-green-800"
              >
                Add Product
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
