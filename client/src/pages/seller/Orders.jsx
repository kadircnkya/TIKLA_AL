import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { assets, dummyOrders } from "../../assets/assets";

const Orders = () => {
  const { currency } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    
    setTimeout(() => {
      setOrders(dummyOrders);
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-auto bg-gray-50">
      <div className="md:p-10 p-4 space-y-6 max-w-5xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-800">Orders List</h2>

        
        {loading && (
          <p className="text-center text-gray-500 py-10">Loading orders...</p>
        )}

        
        {!loading && orders.length === 0 && (
          <p className="text-center text-gray-500 py-10">No orders found.</p>
        )}

        
        {orders.map((order, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            
            <div className="flex gap-4 max-w-md">
              <img
                className="w-12 h-12 object-cover"
                src={assets.box_icon}
                alt="boxIcon"
              />
              <div className="flex flex-col gap-1">
                {order.items.map((item, idx) => (
                  <p key={idx} className="font-medium text-gray-700 text-sm sm:text-base">
                    {item.product.name}{" "}
                    <span className="text-primary">x {item.quantity}</span>
                  </p>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed flex-1">
              <p className="font-medium text-gray-800">
                {order.address.firstName} {order.address.lastName}
              </p>
              <p>
                {order.address.street}, {order.address.city}
              </p>
              <p>
                {order.address.state}, {order.address.zipcode},{" "}
                {order.address.country}
              </p>
              <p>{order.address.phone}</p>
            </div>

            {/* Amount */}
            <p className="font-semibold text-lg text-gray-800">
              {currency}
              {order.amount}
            </p>

            {/* Payment Info */}
            <div className="flex flex-col gap-1 text-xs sm:text-sm text-gray-600">
              <p>Method: {order.paymentType}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              <p>
                Payment:{" "}
                <span
                  className={`px-2 py-0.5 rounded-full text-white text-xs ${
                    order.isPaid ? "bg-green-500" : "bg-orange-400"
                  }`}
                >
                  {order.isPaid ? "Paid" : "Pending"}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
