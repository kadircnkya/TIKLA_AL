import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    setSearchQuery,
    searchQuery,
    getCartCount,
    axios
  } = useAppContext();

  const logout = async () => {
    try {
      const {data} = await axios.get('/api/user/logout');
      if(data.success){
        toast.success(data.message);
        setUser(null);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery, navigate]);

  return (
    <div className="relative z-50">
      <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all shadow-sm">

        {/* Logo + Box */}
        <NavLink 
          to="/" 
          onClick={() => setOpen(false)} 
          className="flex items-center select-none transition-transform duration-300 group"
        >
          <img 
            className="h-11 transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-lg" 
            src={assets.vzllogo} 
            alt="logo" 
          />
          
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center gap-8">
          {["Home", "All Products", "Contact"].map((link, idx) => (
            <NavLink
              key={idx}
              to={link === "All Products" ? "/products" : "/"}
              className="relative text-gray-700 font-medium transition-colors duration-300 hover:text-primary"
            >
              {link}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </NavLink>
          ))}

          {/* Search */}
          <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full transition-shadow hover:shadow-md">
            <input
              onChange={(e) => setSearchQuery(e.target.value)}
              className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
              type="text"
              placeholder="Ürün Ara..."
            />
            <img src={assets.search_icon} alt="search" className="w-4 h-4" />
          </div>

          {/* Cart */}
          <div
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer transition-transform duration-200 hover:scale-110"
          >
            <img
              src={assets.nav_cart_icon}
              alt="cart"
              className="w-6 opacity-80"
            />
            <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full animate-pulse">
              {getCartCount()}
            </button>
          </div>

          {/* User */}
          {!user ? (
            <button
              onClick={() => setShowUserLogin(true)}
              className="cursor-pointer px-8 py-2 bg-green-500 hover:bg-green-600 transition-all duration-300 text-white rounded-full shadow-md hover:shadow-lg"
            >
              Giriş Yap
            </button>
          ) : (
            <div className="relative group">
              <img src={assets.profile_icon} className="w-10 cursor-pointer transition-transform duration-200 hover:scale-110" alt="" />
              <ul className="hidden group-hover:flex flex-col absolute top-12 right-0 bg-white shadow-md border border-gray-200 py-2 w-36 rounded-md text-sm transition-all duration-300">
                <li
                  onClick={() => navigate("/my-orders")}
                  className="p-2 pl-4 hover:bg-primary/10 cursor-pointer transition-colors duration-200"
                >
                  Siparişlerim
                </li>
                <li
                  onClick={logout}
                  className="p-2 pl-4 hover:bg-primary/10 cursor-pointer transition-colors duration-200"
                >
                  Çıkış Yap
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-6 sm:hidden">
          <div
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer transition-transform duration-200 hover:scale-110"
          >
            <img
              src={assets.nav_cart_icon}
              alt="cart"
              className="w-6 opacity-80"
            />
            <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full animate-pulse">
              {getCartCount()}
            </button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="transition-transform duration-200 hover:scale-110"
          >
            <img src={assets.menu_icon} alt="menu" />
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex flex-col items-start gap-2 px-5 text-sm md:hidden animate-fadeIn">
            <NavLink to="/" onClick={() => setOpen(false)}>Ana Sayfa</NavLink>
            <NavLink to="/products" onClick={() => setOpen(false)}>Tüm Ürünler</NavLink>
            {user && <NavLink to="/my-orders" onClick={() => setOpen(false)}>Siparişlerim</NavLink>}
            <NavLink to="/" onClick={() => setOpen(false)}>İletişim</NavLink>

            {!user ? (
              <button
                onClick={() => { setOpen(false); setShowUserLogin(true); }}
                className="cursor-pointer px-6 py-2 mt-2 bg-green-500 hover:bg-green-600 transition-all duration-300 text-white rounded-full shadow-md"
              >
                Giriş Yap
              </button>
            ) : (
              <button
                onClick={logout}
                className="cursor-pointer px-6 py-2 mt-2 bg-green-500 hover:bg-green-600 transition-all duration-300 text-white rounded-full shadow-md"
              >
                Çıkış Yap
              </button>
            )}
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
