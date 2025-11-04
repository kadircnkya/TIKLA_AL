import React, { useState } from "react";
import { assets, categories } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

// Input component
const InputField = ({
  label,
  id,
  type = "text",
  value,
  onChange,
  required,
  placeholder,
}) => (
  <div className="flex flex-col gap-2 w-full">
    <label htmlFor={id} className="text-sm font-medium text-gray-600">
      {label}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-2.5 border rounded-lg outline-none border-gray-300 focus:ring-2 focus:ring-primary transition"
    />
  </div>
);

// Textarea component
const TextAreaField = ({
  label,
  id,
  value,
  onChange,
  placeholder,
  rows = 4,
}) => (
  <div className="flex flex-col gap-2 w-full">
    <label htmlFor={id} className="text-sm font-medium text-gray-600">
      {label}
    </label>
    <textarea
      id={id}
      rows={rows}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 border rounded-lg outline-none border-gray-300 focus:ring-2 focus:ring-primary resize-none transition"
    />
  </div>
);

const AddProduct = () => {
  const { axios } = useAppContext();

  const [form, setForm] = useState({
    files: [],
    name: "",
    description: "",
    category: "",
    price: "",
    offerPrice: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (index, file) => {
    const updatedFiles = [...form.files];
    updatedFiles[index] = file;
    setForm((prev) => ({ ...prev, files: updatedFiles }));
  };

  // Validation
  const validateForm = () => {
    if (!form.name.trim()) return "⚠️ Product name is required.";
    if (!form.category) return "⚠️ Please select a category.";
    if (!form.price || form.price <= 0)
      return "⚠️ Price must be greater than 0.";
    if (!form.offerPrice || form.offerPrice <= 0)
      return "⚠️ Offer price must be greater than 0.";
    if (Number(form.offerPrice) > Number(form.price))
      return "⚠️ Offer price cannot be higher than product price.";
    return null;
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    const errorMessage = validateForm();
    if (errorMessage) {
      toast.error(errorMessage);
      return;
    }

    try {
      const productData = {
        name: form.name,
        description: form.description.split("\n"),
        category: form.category,
        price: form.price,
        offerPrice: form.offerPrice,
      };

      const formData = new FormData();
      formData.append("productData", JSON.stringify(productData));
      form.files.forEach((file) => {
        if (file) formData.append("images", file);
      });

      const { data } = await axios.post("/api/product/add", formData);

      if (data.success) {
        toast.success(data.message);
        setForm({
          files: [],
          name: "",
          description: "",
          category: "",
          price: "",
          offerPrice: "",
        });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    }
  };

  return (
    <div className="flex-1 min-h-screen overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50">
      <div className="w-full max-w-3xl mx-auto bg-white shadow-md rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-800">
          Add New Product
        </h2>

        <form onSubmit={onSubmitHandler} className="space-y-6">
          {/* Images */}
          <div>
            <p className="text-base font-medium text-gray-700">Product Images</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <label
                  key={index}
                  htmlFor={`image${index}`}
                  className="border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center aspect-square cursor-pointer hover:border-primary transition"
                >
                  <input
                    type="file"
                    id={`image${index}`}
                    accept="image/*"
                    hidden
                    onChange={(e) =>
                      handleFileChange(index, e.target.files[0])
                    }
                  />
                  {form.files[index] ? (
                    <img
                      src={URL.createObjectURL(form.files[index])}
                      alt="preview"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <img
                      src={assets.upload_area}
                      alt="upload"
                      className="w-10 h-10 sm:w-12 sm:h-12 opacity-70"
                    />
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Name */}
          <InputField
            label="Product Name"
            id="product-name"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Type here..."
            required
          />

          {/* Description */}
          <TextAreaField
            label="Product Description"
            id="product-description"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Write a short description..."
          />

          {/* Category */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="category"
              className="text-sm font-medium text-gray-600"
            >
              Category
            </label>
            <select
              id="category"
              value={form.category}
              onChange={(e) => handleChange("category", e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg outline-none border-gray-300 focus:ring-2 focus:ring-primary transition"
              required
            >
              <option value="">Select Category</option>
              {categories.map((item, index) => (
                <option key={index} value={item.path}>
                  {item.path}
                </option>
              ))}
            </select>
          </div>

          {/* Price & Offer Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <InputField
              label="Product Price"
              id="product-price"
              type="number"
              value={form.price}
              onChange={(e) => handleChange("price", e.target.value)}
              placeholder="0"
              required
            />
            <InputField
              label="Offer Price"
              id="offer-price"
              type="number"
              value={form.offerPrice}
              onChange={(e) => handleChange("offerPrice", e.target.value)}
              placeholder="0"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
