import { Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAFAFA] py-4 px-6 border-t border-gray-200 flex-shrink-0 mt-auto">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-[#A7A9AA]">
          {/* Left side - Contact Information */}
          <div className="flex flex-col md:flex-row items-center gap-6 mb-3 md:mb-0">
            <div className="flex items-center gap-2">
              <Mail size={16}  />
              <span>support@kacha.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+25111686304/04</span>
            </div>
          </div>

          {/* Right side - Legal Links */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span>Copyright © {currentYear} Kacha DFS S.C</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
