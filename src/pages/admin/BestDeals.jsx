import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBestDeals,
  addBestDeal,
  updateBestDeal,
  deleteBestDeal,
} from "../../store/admin/adminBestDealsSlice";
import { STATUSES } from "../../global/misc/statuses";
import { toast } from "react-hot-toast";

const BestDeals = () => {
  const dispatch = useDispatch();
  const {
    deals = [],
    status,
    error,
  } = useSelector((state) => state.adminBestDeals);

  const [newDeal, setNewDeal] = useState({
    productName: "",
    categoryName: "",
    discountPercent: "",
  });
  const [editId, setEditId] = useState(null);
  const [editDiscount, setEditDiscount] = useState("");

  useEffect(() => {
    dispatch(fetchBestDeals());
  }, [dispatch]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const handleAdd = () => {
    const { productName, categoryName, discountPercent } = newDeal;
    if (!productName || !categoryName || !discountPercent)
      return toast.error("All fields are required");
    dispatch(addBestDeal({ productName, categoryName, discountPercent }));
    setNewDeal({ productName: "", categoryName: "", discountPercent: "" });
    toast.success("Best deal added");
  };

  const handleEditClick = (deal) => {
    setEditId(deal.bestDealId);
    setEditDiscount(deal.discountPercent);
  };

  const handleUpdate = () => {
    if (!editDiscount) return toast.error("Discount percent is required");
    dispatch(
      updateBestDeal({ bestDealId: editId, discountPercent: editDiscount }),
    );
    setEditId(null);
    setEditDiscount("");
    toast.success("Best deal updated");
  };

  const handleDelete = (bestDealId) => {
    if (window.confirm("Delete this best deal?")) {
      dispatch(deleteBestDeal(bestDealId));
      toast.success("Best deal deleted");
    }
  };

  if (status === STATUSES.LOADING)
    return <p className="p-6 text-center">Loading best deals...</p>;

  return (
    <div className="p-4 sm:p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center sm:text-left">
        Best Deals
      </h2>
      <div className="flex flex-col sm:flex-row gap-2 mb-6">
        <input
          type="text"
          placeholder="Product Name"
          value={newDeal.productName}
          onChange={(e) =>
            setNewDeal({ ...newDeal, productName: e.target.value })
          }
          className="border px-3 py-2 rounded w-full sm:w-48"
        />
        <input
          type="text"
          placeholder="Category Name"
          value={newDeal.categoryName}
          onChange={(e) =>
            setNewDeal({ ...newDeal, categoryName: e.target.value })
          }
          className="border px-3 py-2 rounded w-full sm:w-48"
        />
        <input
          type="number"
          placeholder="Discount %"
          value={newDeal.discountPercent}
          onChange={(e) =>
            setNewDeal({ ...newDeal, discountPercent: e.target.value })
          }
          className="border px-3 py-2 rounded w-full sm:w-32"
        />
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full sm:w-auto"
        >
          Add
        </button>
      </div>
      {deals.length === 0 ? (
        <p className="text-center">No best deals found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-center">
                <th className="px-2 sm:px-4 py-2 border">#</th>
                <th className="px-2 sm:px-4 py-2 border">Product</th>
                <th className="px-2 sm:px-4 py-2 border">Category</th>
                <th className="px-2 sm:px-4 py-2 border">Discount %</th>
                <th className="px-2 sm:px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((deal, index) => (
                <tr key={deal.bestDealId} className="text-center">
                  <td className="px-2 sm:px-4 py-2 border">{index + 1}</td>
                  <td className="px-2 sm:px-4 py-2 border">
                    {deal.product?.productName}
                  </td>
                  <td className="px-2 sm:px-4 py-2 border">
                    {deal.product?.category?.categoryName}
                  </td>
                  <td className="px-2 sm:px-4 py-2 border">
                    {editId === deal.bestDealId ? (
                      <input
                        type="number"
                        value={editDiscount}
                        onChange={(e) => setEditDiscount(e.target.value)}
                        className="border px-2 py-1 rounded w-20"
                      />
                    ) : (
                      deal.discountPercent
                    )}
                  </td>
                  <td className="px-2 sm:px-4 py-2 border flex flex-col sm:flex-row justify-center gap-1 sm:gap-2">
                    {editId === deal.bestDealId ? (
                      <>
                        <button
                          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                          onClick={handleUpdate}
                        >
                          Save
                        </button>
                        <button
                          className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                          onClick={() => setEditId(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                          onClick={() => handleEditClick(deal)}
                        >
                          Edit
                        </button>
                        <button
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                          onClick={() => handleDelete(deal.bestDealId)}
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

export default BestDeals;
