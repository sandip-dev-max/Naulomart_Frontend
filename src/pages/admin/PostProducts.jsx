import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Upload, X } from "lucide-react";

import {
  addProduct,
  resetAdminProductState,
} from "../../store/admin/adminProductSlice";
import { STATUSES } from "../../global/misc/statuses";

/* =======================
   Initial State
======================= */

const initialFormState = {
  productName: "",
  productDescription: "",
  productPrice: "",
  stockQty: "",
  categoryName: "",
  brandName: "",
};

const PostProducts = () => {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.adminProducts);

  const [form, setForm] = useState(initialFormState);
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);

  /* =======================
     Handlers
  ======================= */

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    setPreviewImages(files.map((file) => URL.createObjectURL(file)));
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!images.length) {
      toast.error("Please upload at least one product image");
      return;
    }

    const toastId = toast.loading("Uploading product...");

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      images.forEach((img) => {
        formData.append("productImage", img);
      });

      await dispatch(addProduct(formData));

      toast.dismiss(toastId);
      toast.success("Product added successfully 🚀");

      setForm(initialFormState);
      setImages([]);
      setPreviewImages([]);

      dispatch(resetAdminProductState());
    } catch {
      toast.dismiss(toastId);
    }
  };

  /* =======================
     Error Toast
  ======================= */

  useEffect(() => {
    if (status === STATUSES.ERROR && error) {
      toast.error(error);
      dispatch(resetAdminProductState());
    }
  }, [status, error, dispatch]);

  /* =======================
     UI
  ======================= */

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="px-8 py-6 border-b bg-gray-50">
          <h2 className="text-3xl font-bold text-gray-800">
            Add New Product
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Fill in product details and upload images
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Product Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Product Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                name="productName"
                placeholder="Product Name"
                value={form.productName}
                onChange={handleChange}
                required
                className="input border border-gray-300 rounded-lg p-2"
              />

              <input
                type="text"
                name="brandName"
                placeholder="Brand Name"
                value={form.brandName}
                onChange={handleChange}
                required
                className="input border border-gray-300 rounded-lg p-2"
              />

              <input
                type="text"
                name="categoryName"
                placeholder="Category Name"
                value={form.categoryName}
                onChange={handleChange}
                required
                className="input border border-gray-300 rounded-lg p-2"
              />

              <input
                type="number"
                name="productPrice"
                placeholder="Price"
                value={form.productPrice}
                onChange={handleChange}
                required
                className="input border border-gray-300 rounded-lg p-2"
              />

              <input
                type="number"
                name="stockQty"
                placeholder="Stock Quantity"
                value={form.stockQty}
                onChange={handleChange}
                required
                className="input border border-gray-300 rounded-lg p-2"
              />
            </div>

            <textarea
              name="productDescription"
              placeholder="Product Description"
              value={form.productDescription}
              onChange={handleChange}
              required
              rows={4}
              className="input border border-gray-300 rounded-lg p-2 col-span-2 w-full mt-4 resize-none"
            />
          </div>

          {/* Images */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Product Images
            </h3>

            <label className="flex items-center justify-center gap-2 border-2 border-dashed
                              rounded-xl p-6 cursor-pointer hover:bg-gray-50 transition">
              <Upload size={20} />
              <span className="font-medium">Upload Images</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {previewImages.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
                {previewImages.map((src, index) => (
                  <div
                    key={index}
                    className="relative group rounded-xl overflow-hidden border"
                  >
                    <img
                      src={src}
                      alt="preview"
                      className="w-full h-32 object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-black/70 text-white
                                 rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={status === STATUSES.LOADING}
              className="w-full bg-black text-white py-4 rounded-2xl text-lg font-semibold
                         hover:bg-gray-900 transition disabled:opacity-60"
            >
              {status === STATUSES.LOADING
                ? "Uploading..."
                : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostProducts;
