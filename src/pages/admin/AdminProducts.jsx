import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
  fetchMyProducts,
  deleteProduct,
  updateProduct,
} from "../../store/admin/adminProductSlice";

import { STATUSES } from "../../global/misc/statuses";

const AdminProducts = () => {
  const dispatch = useDispatch();
  const { products = [], status } = useSelector((state) => state.adminProducts);

  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchMyProducts());
  }, [dispatch]);

  const getImage = (images) => {
    if (!images) return "/no-image.png";
    if (Array.isArray(images)) return images[0];

    try {
      const parsed = JSON.parse(images);
      return parsed?.[0] || "/no-image.png";
    } catch {
      return "/no-image.png";
    }
  };

  const handleEdit = (product) => {
    setEditingProduct({
      id: product.id,
      productName: product.productName || "",
      productDescription: product.productDescription || "",
      productPrice: product.productPrice || "",
      stockQty: product.stockQty || "",
      categoryName: product.category?.categoryName || "",
      brandName: product.brand?.brandName || "",
      images: [],
    });
    setOpen(true);
  };

  const handleFileChange = (e) => {
    setEditingProduct((prev) => ({
      ...prev,
      images: Array.from(e.target.files),
    }));
  };

  const handleUpdate = async () => {
    toast.loading("Updating product...", { id: "update" });

    try {
      const formData = new FormData();

      [
        "productName",
        "productDescription",
        "productPrice",
        "stockQty",
        "categoryName",
        "brandName",
      ].forEach((key) => formData.append(key, editingProduct[key] || ""));

      if (editingProduct.images.length > 0) {
        editingProduct.images.forEach((file) =>
          formData.append("productImage", file),
        );
      }

      await dispatch(updateProduct({ id: editingProduct.id, data: formData }));

      toast.success("Product updated successfully", { id: "update" });
      setOpen(false);
      setEditingProduct(null);
    } catch {
      toast.error("Failed to update product", { id: "update" });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    toast.loading("Deleting product...", { id: "delete" });
    try {
      await dispatch(deleteProduct(id));
      toast.success("Product deleted", { id: "delete" });
    } catch {
      toast.error("Delete failed", { id: "delete" });
    }
  };

  if (status === STATUSES.LOADING) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h2 className="text-2xl font-bold mb-6 text-center sm:text-left">
        My Products
      </h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500 mt-20">
          No products created by you.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-4 bg-white border rounded-xl p-4 shadow-sm"
            >
              <img
                src={`${import.meta.env.VITE_API_URL}/uploads/${getImage(
                  product.productImages,
                )}`}
                className="h-28 w-28 sm:h-16 sm:w-16 object-cover rounded border shrink-0"
                onError={(e) => (e.target.src = "/no-image.png")}
                alt={product.productName}
              />

              <div className="flex-1 w-full">
                <p className="font-semibold text-lg sm:text-base">
                  {product.productName}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {product.category?.categoryName} • {product.brand?.brandName}
                </p>
                <p className="font-semibold mt-2">Rs. {product.productPrice}</p>
              </div>

              <div className="flex gap-2 mt-2 sm:mt-0">
                <button
                  onClick={() => handleEdit(product)}
                  className="px-4 py-2 bg-blue-600 text-white rounded w-full sm:w-auto"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(product.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded w-full sm:w-auto"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {open && editingProduct && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 overflow-y-auto max-h-[90vh]">
            <h3 className="font-bold text-lg mb-4 text-center sm:text-left">
              Edit Product
            </h3>

            {[
              ["Product Name", "productName"],
              ["Description", "productDescription"],
              ["Price", "productPrice"],
              ["Stock", "stockQty"],
              ["Category", "categoryName"],
              ["Brand", "brandName"],
            ].map(([label, key]) => (
              <div key={key} className="mb-3">
                <label className="text-sm">{label}</label>
                <input
                  value={editingProduct[key]}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      [key]: e.target.value,
                    })
                  }
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
            ))}

            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="mb-4"
            />

            <div className="flex flex-col sm:flex-row justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
