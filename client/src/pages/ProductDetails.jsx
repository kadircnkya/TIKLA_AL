import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductDetails = () => {
  const { products, navigate, currency, addToCart } = useAppContext();
  const { id } = useParams();

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);

  const product = products.find((item) => item._id === id);

  useEffect(() => {
    if (products.length > 0 && product) {
      let productsCopy = products.filter(
        (item) => product.category === item.category && item._id !== product._id
      );
      setRelatedProducts(productsCopy.slice(0, 5));
    }
  }, [products, product]);

  useEffect(() => {
    setThumbnail(product?.image[0] ? product.image[0] : null);
  }, [product]);

  return (
    product && (
      <div className="mt-10 px-4 md:px-8">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-500">
          <Link to={"/"} className="hover:text-primary">Ana Sayfa</Link> /
          <Link to={"/products"} className="hover:text-primary"> Ürünler</Link> /
          <Link
            to={`/products/${product.category.toLowerCase()}`}
            className="hover:text-primary"
          >
            {" "}{product.category}
          </Link>{" "}
          / <span className="text-primary font-medium">{product.name}</span>
        </p>

        <div className="flex flex-col md:flex-row gap-10 mt-6">
          {/* Sol taraf görseller */}
          <div className="flex gap-3 w-full md:w-1/2">
            <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto">
              {product.image.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setThumbnail(image)}
                  className={`border rounded-lg overflow-hidden cursor-pointer transition hover:scale-105 ${
                    thumbnail === image ? "border-primary" : "border-gray-300"
                  }`}
                >
                  <img
                    src={image}
                    alt={`Küçük Resim ${index + 1}`}
                    className="w-20 h-20 object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden shadow-sm">
              <img
                src={thumbnail}
                alt="Seçili ürün"
                className="w-full h-full object-contain max-h-[500px]"
              />
            </div>
          </div>

          {/* Sağ taraf detaylar */}
          <div className="text-sm w-full md:w-1/2">
            <h1 className="text-2xl md:text-3xl font-semibold">{product.name}</h1>

            {/* Yıldız ve yorum */}
            <div className="flex items-center gap-0.5 mt-2">
              {Array(5).fill("").map((_, i) => (
                <img
                  key={i}
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt="Değerlendirme"
                  className="w-4 h-4"
                />
              ))}
              <p className="text-base ml-2 text-gray-600">(4 Değerlendirme)</p>
            </div>

            {/* Fiyat */}
            <div className="mt-6">
              <p className="text-gray-400 line-through">
                Eski Fiyat: {currency}
                {product.price}
              </p>
              <p className="text-2xl font-bold text-primary">
                İndirimli: {currency}
                {product.offerPrice}
              </p>
              <span className="text-gray-500 text-sm">
                (Tüm vergiler dahildir)
              </span>
            </div>

            {/* Açıklama */}
            <p className="text-base font-medium mt-6">Ürün Hakkında</p>
            <ul className="list-disc ml-5 text-gray-600 space-y-1 mt-2">
              {product.description.map((desc, index) => (
                <li key={index}>{desc}</li>
              ))}
            </ul>

            {/* Butonlar */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              {/* Sepete Ekle */}
              <button
                onClick={() => addToCart(product._id)}
                className="w-full py-3.5 font-medium bg-gray-100 text-gray-800 rounded-xl 
                           transition active:scale-95 
                           hover:bg-gray-200 hover:shadow-md"
              >
                Sepete Ekle
              </button>

              {/* Hemen Satın Al */}
              <button
                onClick={() => {
                  addToCart(product._id);
                  navigate("/cart");
                }}
                className="w-full py-3.5 font-medium bg-primary text-white rounded-xl 
                           transition active:scale-95
                           hover:bg-green-700 hover:shadow-lg"
              >
                Hemen Satın Al
              </button>
            </div>
          </div>
        </div>

        {/* İlgili ürünler */}
        <div className="flex flex-col items-center mt-20">
          <div className="flex flex-col items-center w-max">
            <p className="text-lg font-medium">İlgili Ürünler</p>
            <div className="w-20 h-0.5 bg-primary rounded-full mt-2"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 mt-6 w-full">
            {relatedProducts
              .filter((p) => p.inStock)
              .map((p, index) => (
                <ProductCard key={index} product={p} />
              ))}
          </div>

          <button
            onClick={() => {
              navigate("/products");
              scrollTo(0, 0);
            }}
            className="mx-auto cursor-pointer px-8 sm:px-12 my-16 py-3 border rounded-lg 
                       text-primary font-medium 
                       hover:bg-primary/20 hover:shadow-md 
                       transition active:scale-95"
          >
            Daha Fazla Gör
          </button>
        </div>
      </div>
    )
  );
};

export default ProductDetails;
