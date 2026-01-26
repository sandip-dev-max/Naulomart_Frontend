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

  const { products = [], status } = useSelector(
    (state) => state.adminProducts
  );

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

      // Append all editable fields except images & id
      [
        "productName",
        "productDescription",
        "productPrice",
        "stockQty",
        "categoryName",
        "brandName",
      ].forEach((key) => {
        formData.append(key, editingProduct[key] || "");
      });

      // Append image files with key "productImage" (matching backend multer config)
      if (editingProduct.images.length > 0) {
        editingProduct.images.forEach((file) =>
          formData.append("productImage", file)
        );
      }

      // Debug: Check what's inside formData
      for (const pair of formData.entries()) {
        console.log(pair[0], pair[1]);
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
    <div className="w-full mx-auto px-6 py-8">
      <h2 className="text-2xl font-bold mb-6">My Products</h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500 mt-20">
          No products created by you.
        </p>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-6 bg-white border rounded-xl px-6 py-4 shadow-sm"
            >
              <img
                src={`${import.meta.env.VITE_API_URL}/uploads/${getImage(
                  product.productImages
                )}`}
                className="h-16 w-16 object-cover rounded border"
                onError={(e) => (e.target.src = "/no-image.png")}
                alt={product.productName}
              />

              <div className="flex-1">
                <p className="font-semibold">{product.productName}</p>
                <p className="text-xs text-gray-500">
                  {product.category?.categoryName} • {product.brand?.brandName}
                </p>
              </div>

              <div className="font-semibold">Rs. {product.productPrice}</div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(product.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded"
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
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl w-full max-w-lg p-6">
            <h3 className="font-bold text-lg mb-4">Edit Product</h3>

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

            <div className="flex justify-end gap-2">
              <button onClick={() => setOpen(false)}>Cancel</button>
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
