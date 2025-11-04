import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets, dummyAddress } from "../assets/assets";

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    removeFromCart,
    getCartCount,
    updateCartItem,
    navigate,
    getCartAmount,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState(dummyAddress);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(dummyAddress[0]);
  const [paymentOption, setPaymentOption] = useState("COD");

  const getCart = () => {
    let tempArray = [];
    for (const key in cartItems) {
      const product = products.find((item) => item._id === key);
      if (product) {
        product.quantity = cartItems[key];
        tempArray.push(product);
      }
    }
    setCartArray(tempArray);
  };

  const placeOrder = async () => {
    // Sipariş verme işlemleri buraya
  };

  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    }
  }, [products, cartItems]);

  return products.length > 0 && cartItems ? (
    <div className="flex flex-col md:flex-row mt-16">
      {/* Sol taraf: Sepet Ürünleri */}
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-medium mb-6">
          Sepetim{" "}
          <span className="text-sm text-primary">
            {getCartCount()} Ürün
          </span>
        </h1>

        <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
          <p className="text-left">Ürün Detayı</p>
          <p className="text-center">Ara Toplam</p>
          <p className="text-center">İşlem</p>
        </div>

        {cartArray.map((product, index) => (
          <div
            key={index}
            className="grid grid-cols-[2fr_1fr_1fr] items-center text-sm md:text-base font-medium py-3 border-b border-gray-200"
          >
            <div className="flex items-center md:gap-6 gap-3">
              <div
                onClick={() => {
                  navigate(
                    `/products/${product.category.toLowerCase()}/${product._id}`
                  );
                  scrollTo(0, 0);
                }}
                className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition"
              >
                <img
                  className="max-w-full h-full object-cover"
                  src={product.image[0]}
                  alt={product.name}
                />
              </div>
              <div>
                <p className="hidden md:block font-semibold">{product.name}</p>
                <div className="font-normal text-gray-500/70 mt-1">
                  <p>
                    Ağırlık: <span>{product.weight || "Belirtilmedi"}</span>
                  </p>
                  <div className="flex items-center mt-2">
                    <p className="mr-2">Adet:</p>
                    {/* Daha dokunulabilir qty */}
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() =>
                          updateCartItem(product._id, Math.max(1, product.quantity - 1))
                        }
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg font-bold"
                      >
                        −
                      </button>
                      <span className="px-4 py-1 text-base">{product.quantity}</span>
                      <button
                        onClick={() =>
                          updateCartItem(product._id, product.quantity + 1)
                        }
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-center">
              {currency}
              {product.offerPrice * product.quantity}
            </p>

            <button
              onClick={() => removeFromCart(product._id)}
              className="cursor-pointer mx-auto hover:scale-110 transition"
            >
              <img
                src={assets.remove_icon}
                alt="remove"
                className="inline-block w-6 h-6"
              />
            </button>
          </div>
        ))}

        <button
          onClick={() => {
            navigate("/products");
            scrollTo(0, 0);
          }}
          className="group cursor-pointer flex items-center mt-8 gap-2 text-primary font-medium"
        >
          <img
            className="group-hover:-translate-x-1 transition"
            src={assets.arrow_right_icon_colored}
            alt="arrow"
          />
          Alışverişe Devam Et
        </button>
      </div>

      {/* Sağ taraf: Sipariş Özeti */}
      <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70 rounded-lg">
        <h2 className="text-xl md:text-xl font-medium">Sipariş Özeti</h2>
        <hr className="border-gray-300 my-5" />

        <div className="mb-6">
          <p className="text-sm font-medium uppercase">Teslimat Adresi</p>
          <div className="relative flex justify-between items-start mt-2">
            <p className="text-gray-500 text-sm">
              {selectedAddress
                ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`
                : "Adres bulunamadı"}
            </p>
            <button
              onClick={() => setShowAddress(!showAddress)}
              className="text-primary hover:underline cursor-pointer ml-2"
            >
              Değiştir
            </button>
            {showAddress && (
              <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full rounded-md shadow-lg z-10">
                {addresses.map((address, index) => (
                  <p
                    key={index}
                    onClick={() => {
                      setSelectedAddress(address);
                      setShowAddress(false);
                    }}
                    className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {address.street}, {address.city}, {address.state},{" "}
                    {address.country}
                  </p>
                ))}
                <p
                  onClick={() => navigate("/add-address")}
                  className="text-primary text-center cursor-pointer p-2 hover:bg-primary-dull"
                >
                  Yeni Adres Ekle
                </p>
              </div>
            )}
          </div>

          <p className="text-sm font-medium uppercase mt-6">Ödeme Yöntemi</p>
          <select
            onChange={(e) => setPaymentOption(e.target.value)}
            className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none rounded-md"
          >
            <option value="COD">Kapıda Ödeme</option>
            <option value="Online">Online Ödeme</option>
          </select>
        </div>

        <hr className="border-gray-300" />

        <div className="text-gray-500 mt-4 space-y-2 text-sm">
          <p className="flex justify-between">
            <span>Ürün Fiyatı</span>
            <span>
              {currency} {getCartAmount()}
            </span>
          </p>
          <p className="flex justify-between">
            <span>Kargo Ücreti</span>
            <span className="text-green-600">Ücretsiz</span>
          </p>
          <p className="flex justify-between">
            <span>Vergi (2%)</span>
            <span>
              {currency}
              {getCartAmount() * 2 / 100}
            </span>
          </p>
          <p className="flex justify-between text-lg font-medium mt-3">
            <span>Genel Toplam:</span>
            <span>
              {currency}
              {getCartAmount() + (getCartAmount() * 2) / 100}
            </span>
          </p>
        </div>

        <button
          onClick={placeOrder}
          className="w-full py-3 mt-6 cursor-pointer bg-primary text-white font-medium hover:bg-primary-dull transition rounded-lg"
        >
          {paymentOption === "COD"
            ? "Siparişi Tamamla"
            : "Ödemeye Devam Et"}
        </button>
      </div>
    </div>
  ) : null;
};

export default Cart;
