import React, { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import { Check, X } from "lucide-react";
import toast from "react-hot-toast";

const ProductList = () => {
  const { products, currency, axios } = useAppContext();
  const [localProducts, setLocalProducts] = useState([]);

  // Sayfa ilk yüklendiğinde products'ı localProducts'a at
  useEffect(() => {
    setLocalProducts(products);
  }, [products]);

  // Stok değiştirme fonksiyonu
  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post("/api/product/stock", {
        id,
        inStock,
      });

      if (data.success) {
        // Backend güncelledikten sonra local state'i güncelle
        setLocalProducts((prev) =>
          prev.map((p) =>
            p._id === id ? { ...p, inStock: inStock } : p
          )
        );
        toast.success(data.message || "Stock updated successfully");
      } else {
        toast.error(data.message || "Failed to update stock");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-auto flex flex-col">
      <div className="w-full md:p-10 p-4">
        <h2 className="pb-6 text-2xl font-bold text-gray-900">
          All Products
        </h2>

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-200">
          {/* Masaüstü görünüm: Tablo */}
          <div className="hidden md:block overflow-x-auto">
            <table className="table-auto w-full">
              <thead className="bg-gray-100 text-gray-700 text-sm sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 font-semibold text-left">Product</th>
                  <th className="px-6 py-3 font-semibold text-left">Category</th>
                  <th className="px-6 py-3 font-semibold text-left">Selling Price</th>
                  <th className="px-6 py-3 font-semibold text-left">Stock</th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-600">
                {localProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="border-t hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="border border-gray-200 rounded-lg overflow-hidden">
                        <img
                          src={product.image[0]}
                          alt={product.name}
                          className="w-16 h-16 object-cover"
                        />
                      </div>
                      <span className="truncate font-medium text-gray-900">
                        {product.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">{product.category}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {currency}
                      {product.offerPrice}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() =>
                          toggleStock(product._id, !product.inStock)
                        }
                        className={`relative inline-flex items-center w-14 h-8 rounded-full transition-colors duration-300 ${
                          product.inStock ? "bg-green-500" : "bg-red-500"
                        }`}
                      >
                        <span
                          className={`absolute left-1 top-1 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-md transform transition-transform duration-300 ${
                            product.inStock ? "translate-x-6" : "translate-x-0"
                          }`}
                        >
                          {product.inStock ? (
                            <Check size={16} className="text-green-600" />
                          ) : (
                            <X size={16} className="text-red-600" />
                          )}
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobil görünüm: Kart listesi */}
          <div className="md:hidden divide-y">
            {localProducts.map((product) => (
              <div
                key={product._id}
                className="flex items-center justify-between p-4 hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={product.image[0]}
                      alt={product.name}
                      className="w-14 h-14 object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">
                      {product.name}
                    </span>
                    <span className="text-xs text-gray-500">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="font-semibold text-gray-900">
                    {currency}
                    {product.offerPrice}
                  </span>
                  <button
                    onClick={() =>
                      toggleStock(product._id, !product.inStock)
                    }
                    className={`relative inline-flex items-center w-12 h-7 rounded-full transition-colors duration-300 ${
                      product.inStock ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-md transform transition-transform duration-300 ${
                        product.inStock ? "translate-x-5" : "translate-x-0"
                      }`}
                    >
                      {product.inStock ? (
                        <Check size={14} className="text-green-600" />
                      ) : (
                        <X size={14} className="text-red-600" />
                      )}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
