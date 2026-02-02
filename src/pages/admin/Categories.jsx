import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchCategories,
  deleteCategory,
  updateCategory,
  addCategory,
} from "../../store/admin/categoriesSlice";
import { STATUSES } from "../../global/misc/statuses";
import { toast } from "react-hot-toast";

const Categories = () => {
  const dispatch = useDispatch();
  const { categories, status, error } = useSelector((state) => state.categories);

  const [editId, setEditId] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  /* ---------- ADD ---------- */
  const handleAdd = () => {
    if (!newCategory.trim()) {
      toast.error("Category name is required");
      return;
    }
    dispatch(addCategory(newCategory));
    toast.success("Category added");
    setNewCategory("");
  };

  /* ---------- DELETE ---------- */
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      dispatch(deleteCategory(id));
      toast.success("Category deleted");
    }
  };

  /* ---------- EDIT ---------- */
  const handleEditClick = (cat) => {
    setEditId(cat.id);
    setCategoryName(cat.categoryName);
  };

  const handleUpdate = () => {
    if (!categoryName.trim()) {
      toast.error("Category name is required");
      return;
    }
    dispatch(updateCategory({ id: editId, categoryName }));
    toast.success("Category updated");
    setEditId(null);
    setCategoryName("");
  };

  if (status === STATUSES.LOADING) {
    return <p className="p-6 text-center">Loading categories...</p>;
  }

  return (
    <div className="p-4 sm:p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center sm:text-left">Categories</h2>

      {/* ---------- ADD CATEGORY ---------- */}
      <div className="flex flex-col sm:flex-row gap-2 mb-6">
        <input
          type="text"
          placeholder="New category name"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="border px-3 py-2 rounded w-full sm:w-64"
        />
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full sm:w-auto"
        >
          Add Category
        </button>
      </div>

      {categories.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No categories found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-center">
                <th className="px-2 sm:px-4 py-2 border">#</th>
                <th className="px-2 sm:px-4 py-2 border">Category Name</th>
                <th className="px-2 sm:px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, index) => (
                <tr key={cat.id} className="text-center">
                  <td className="px-2 sm:px-4 py-2 border">{index + 1}</td>
                  <td className="px-2 sm:px-4 py-2 border">
                    {editId === cat.id ? (
                      <input
                        type="text"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      cat.categoryName
                    )}
                  </td>
                  <td className="px-2 sm:px-4 py-2 border flex flex-col sm:flex-row justify-center gap-2">
                    {editId === cat.id ? (
                      <>
                        <button
                          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 w-full sm:w-auto"
                          onClick={handleUpdate}
                        >
                          Save
                        </button>
                        <button
                          className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500 w-full sm:w-auto"
                          onClick={() => setEditId(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 w-full sm:w-auto"
                          onClick={() => handleEditClick(cat)}
                        >
                          Edit
                        </button>
                        <button
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 w-full sm:w-auto"
                          onClick={() => handleDelete(cat.id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Categories;
