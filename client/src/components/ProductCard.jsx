import React from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const ProductCard = ({ product }) => {
  const { currency, addToCart, removeFromCart, cartItems, navigate } =
    useAppContext();

  if (!product) return null;

  // İndirim yüzdesini doğru hesapla
  const discountPercentage =
    product.price > product.offerPrice
      ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
      : 0;

  // Rastgele görüntülenme sayısı (100 ve üstü)
  const randomViews = Math.floor(Math.random() * 900) + 100; // 100 - 999 arası

  const handleClick = () => {
    if (product?.category) {
      navigate(`/products/${product.category.toLowerCase()}/${product._id}`);
      scrollTo(0, 0);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="
        relative group border border-gray-200 rounded-xl p-4 bg-white shadow-md
        hover:shadow-2xl hover:scale-105 transition-transform duration-300
        w-full max-w-[220px] flex-shrink-0 cursor-pointer
        overflow-hidden
        before:absolute before:inset-0 before:rounded-xl before:border-2 before:border-green-400
        before:opacity-0 before:transition before:duration-300 hover:before:opacity-100
        hover:before:animate-pulse
      "
    >
      {discountPercentage > 0 && (
        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-xl z-20">
          {discountPercentage}% İNDİRİM
        </div>
      )}

      <div className="flex items-center justify-center relative z-10">
        <img
          className="group-hover:scale-110 transition-transform duration-300 h-32 object-contain"
          src={product.image?.[0]}
          alt={product.name}
        />
      </div>

      <div className="text-gray-500/80 text-sm mt-2 relative z-10">
        <p>{product.category || "Uncategorized"}</p>
        <p className="text-gray-800 font-medium text-base truncate">
          {product.name}
        </p>

        <div className="flex items-center gap-1 mt-1">
          {Array(5)
            .fill("")
            .map((_, i) => (
              <img
                key={i}
                className="w-4 h-4"
                src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                alt=""
              />
            ))}
          <p>({randomViews})</p>
        </div>

        <div className="flex items-end justify-between mt-3">
          <div className="flex flex-col items-start">
            <span className="text-xl font-extrabold text-primary">
              <span className="font-bold">{currency}</span>
              {product.offerPrice}
            </span>

            {discountPercentage > 0 && (
              <span className="text-sm text-gray-400 line-through mt-0.5">
                {currency}
                {product.price}
              </span>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="text-primary flex-shrink-0"
          >
            {!cartItems[product._id] ? (
              <button
                className="
                  flex items-center justify-center gap-1 
                  bg-primary/10 border border-primary/40 px-2 h-[30px] rounded cursor-pointer text-xs
                  hover:bg-primary/30 hover:text-primary transition-colors duration-200
                "
                onClick={() => addToCart(product._id)}
              >
                <img src={assets.cart_icon} alt="cart_icon" className="w-3.5" />
                Ekle
              </button>
            ) : (
              <div className="flex items-center justify-center gap-2 px-2 h-[30px] bg-primary/25 rounded select-none text-sm">
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="cursor-pointer text-md px-2 h-full"
                >
                  -
                </button>
                <span className="w-4 text-center">
                  {cartItems[product._id]}
                </span>
                <button
                  onClick={() => addToCart(product._id)}
                  className="cursor-pointer text-md px-2 h-full"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
