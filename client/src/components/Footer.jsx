import { assets, footerLinks } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-50 mt-24 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 py-10 flex flex-col md:flex-row justify-between gap-10">
        {/* Logo & Açıklama */}
        <div className="flex flex-col md:max-w-xs">
          <img className="w-32 mb-4" src={assets.logo} alt="logo" />
          <p className="text-gray-600 text-sm md:text-base">
            Taze ürünleri kapınıza getiriyoruz. Alışverişinizi hızlı ve güvenilir yapın.
          </p>
        </div>

        {/* Footer Linkleri */}
        <div className="flex flex-wrap gap-6 md:gap-12">
          {footerLinks.map((section) => (
            <div key={section.title} className="flex flex-col">
              <h3 className="font-semibold text-gray-900 mb-3">{section.title}</h3>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.text}>
                    <a
                      href={link.url}
                      className="text-gray-600 hover:text-primary transition-colors text-sm"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 py-4 text-center text-gray-500 text-sm md:text-base">
        © {new Date().getFullYear()} puffX. Tüm hakları saklıdır.
      </div>
    </footer>
  );
};

export default Footer;
