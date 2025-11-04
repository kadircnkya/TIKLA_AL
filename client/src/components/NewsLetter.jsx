const NewsLetter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-4 mt-24 pb-14 bg-gray-50 py-12 rounded-xl shadow-lg">
      <h1 className="md:text-4xl text-2xl font-bold text-gray-800">
        Fırsatları Kaçırma!
      </h1>
      <p className="md:text-lg text-gray-600 max-w-xl">
        En son kampanyalardan, yeni ürünlerden ve özel indirimlerden haberdar olmak için abone olun.
      </p>
      <form className="flex flex-col md:flex-row items-center justify-center w-full max-w-2xl gap-4">
        <input
          className="border border-gray-300 rounded-md px-4 py-3 w-full md:flex-1 focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-gray-400"
          type="email"
          placeholder="E-posta adresinizi girin"
          required
        />
        <button
          type="submit"
          className="px-8 py-3 bg-green-500 text-white font-semibold rounded-md hover:bg-green-600 hover:scale-105 hover:shadow-lg transition-all duration-300"
        >
          Abone Ol
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;