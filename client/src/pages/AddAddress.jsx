import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

// Input Field Component
const InputField = ({ type, placeholder, name, handleChange, address }) => (
  <input
    className="w-full px-3 py-3 border border-green-200 rounded-xl outline-none text-gray-700 focus:border-green-400 focus:ring-2 focus:ring-green-300/50 transition duration-200 shadow-sm hover:shadow-md bg-white/90"
    type={type}
    placeholder={placeholder}
    onChange={handleChange}
    name={name}
    value={address[name] || ""}
    required
  />
);

const AddAddress = () => {
  const { axios, user, navigate } = useAppContext();
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prevAddress) => ({
      ...prevAddress,
      [name]: value,
    }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const submitAddress = {
        ...address,
        zipcode: Number(address.zipcode),
      };

      const { data } = await axios.post("/api/address/add", {
        address: submitAddress,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/cart");
        window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll reset
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/cart");
    }
  }, [user]);

  return (
    <div className="min-h-screen w-screen bg-white flex flex-col items-center pt-16 pb-16">
      <p className="text-3xl md:text-4xl font-extrabold text-center text-green-800 drop-shadow-sm">
        Add Shipping{" "}
        <span className="bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent">
          Address
        </span>
      </p>

      <div className="flex flex-col md:flex-row justify-between mt-12 items-start w-full max-w-6xl px-4 gap-8">
        {/* Form Container */}
        <div className="flex-1 max-w-lg w-full relative overflow-hidden">
          <div className="absolute inset-0 bg-green-50/70 rounded-3xl shadow-2xl backdrop-blur-md"></div>

          <form
            onSubmit={onSubmitHandler}
            className="relative space-y-4 mt-2 p-8 rounded-3xl transition-transform duration-300 hover:scale-[1.02]" // Scale reduced
          >
            <div className="grid grid-cols-2 gap-4">
              <InputField
                handleChange={handleChange}
                address={address}
                name="firstName"
                type="text"
                placeholder="First Name"
              />
              <InputField
                handleChange={handleChange}
                address={address}
                name="lastName"
                type="text"
                placeholder="Last Name"
              />
            </div>

            <InputField
              handleChange={handleChange}
              address={address}
              name="email"
              type="email"
              placeholder="Email Address"
            />
            <InputField
              handleChange={handleChange}
              address={address}
              name="street"
              type="text"
              placeholder="Street"
            />

            <div className="grid grid-cols-2 gap-4">
              <InputField
                handleChange={handleChange}
                address={address}
                name="city"
                type="text"
                placeholder="City"
              />
              <InputField
                handleChange={handleChange}
                address={address}
                name="state"
                type="text"
                placeholder="State"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InputField
                handleChange={handleChange}
                address={address}
                name="zipcode"
                type="number"
                placeholder="Zip Code"
              />
              <InputField
                handleChange={handleChange}
                address={address}
                name="country"
                type="text"
                placeholder="Country"
              />
            </div>

            <InputField
              handleChange={handleChange}
              address={address}
              name="phone"
              type="text"
              placeholder="Phone"
            />

            <button className="w-full mt-6 bg-gradient-to-r from-green-300 to-green-500 text-white py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200 uppercase font-semibold tracking-wider">
              Save Address
            </button>
          </form>
        </div>

        {/* Image */}
        <div className="flex justify-center mt-8 md:mt-0 md:flex-1">
          <img
            className="w-56 md:w-96 max-h-96 object-contain drop-shadow-xl"
            src={assets.add_address_iamge}
            alt="Add Address"
          />
        </div>
      </div>
    </div>
  );
};

export default AddAddress;
