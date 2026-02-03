import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBrands,
  addBrand,
  updateBrand,
  deleteBrand,
} from "../../store/brandSlice";
import { STATUSES } from "../../global/misc/statuses";

const PostBrand = () => {
  const dispatch = useDispatch();
  const { brands, status, error } = useSelector((state) => state.brand);

  const [isOpen, setIsOpen] = useState(false);
  const [brandName, setBrandName] = useState("");
  const [brandImage, setBrandImage] = useState(null);
  const [editingBrand, setEditingBrand] = useState(null);

  useEffect(() => {
    dispatch(fetchBrands());
  }, [dispatch]);

  const resetForm = () => {
    setIsOpen(false);
    setBrandName("");
    setBrandImage(null);
    setEditingBrand(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("brandName", brandName);
    if (brandImage) {
      formData.append("brandImage", brandImage);
    }

    if (editingBrand) {
      dispatch(updateBrand({ id: editingBrand.id, formData }));
    } else {
      dispatch(addBrand(formData));
    }

    resetForm();
  };

  const handleEdit = (brand) => {
    setEditingBrand(brand);
    setBrandName(brand.brandName);
    setBrandImage(null);
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this brand?")) {
      dispatch(deleteBrand(id));
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Add Brand
      </button>

      {/* MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-40 flex justify-center items-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded w-96"
          >
            <h2 className="text-xl mb-4">
              {editingBrand ? "Edit Brand" : "Add Brand"}
            </h2>

            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Brand Name"
              className="border p-2 w-full mb-3"
              required
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setBrandImage(e.target.files[0])}
            />

            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={resetForm}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                {editingBrand ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STATUS */}
      {status === STATUSES.LOADING && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* LIST */}
      <ul className="space-y-2 mt-4">
        {brands.map((brand) => (
          <li
            key={brand.id}
            className="flex justify-between items-center border p-2 rounded"
          >
            <div className="flex items-center gap-3">
              {brand.brandImage && (
                <img
                  src={`http://localhost:5050/uploads/${brand.brandImage}`}
                  alt={brand.brandName}
                  className="w-12 h-12 rounded object-cover"
                />
              )}
              <span>{brand.brandName}</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(brand)}
                className="bg-yellow-500 text-white px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(brand.id)}
                className="bg-red-600 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostBrand;
