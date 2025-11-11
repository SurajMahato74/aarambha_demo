import { useState } from 'react';
import { Menu, X, Heart, MessageCircle } from 'lucide-react';

interface HeaderProps {
  showHeader: boolean;
}

export default function Header({ showHeader }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white shadow-md transition-transform duration-300 ease-in-out ${
        showHeader ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <a href="tel:+977-1-4123456" className="hover:text-gray-200 transition">
              📞 +977-1-4123456
            </a>
            <a href="mailto:info@aarambha.org" className="hover:text-gray-200 transition">
              📧 info@aarambha.org
            </a>
          </div>
          <div className="flex gap-4">
            <button className="hover:text-gray-200 transition flex items-center gap-1">
              <MessageCircle size={16} /> Report Dropout
            </button>
          </div>
        </div>
      </div>

      <nav className="bg-white px-4 py-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">
              A
            </div>
            <span className="font-bold text-lg text-gray-800">Aarambha</span>
          </div>

          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-16 left-0 right-0 bg-white md:bg-transparent shadow-md md:shadow-none gap-6 p-4 md:p-0`}>
            <a href="#home" className="text-gray-700 hover:text-primary transition">Home</a>
            <a href="#about" className="text-gray-700 hover:text-primary transition">About Us</a>
            <a href="#projects" className="text-gray-700 hover:text-primary transition">Our Work</a>
            <a href="#stories" className="text-gray-700 hover:text-primary transition">Stories</a>
            <div className="relative group">
              <button className="text-gray-700 hover:text-primary transition flex items-center gap-1">
                Get Involved
                <span>▼</span>
              </button>
              <div className="hidden group-hover:block absolute top-full left-0 bg-white shadow-lg rounded-lg py-2 w-40">
                <a href="#donate" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Donate</a>
                <a href="#volunteer" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Volunteer</a>
              </div>
            </div>
            <a href="#events" className="text-gray-700 hover:text-primary transition">Events</a>
            <a href="#contact" className="text-gray-700 hover:text-primary transition">Contact</a>
          </div>

          <button className="bg-primary hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition transform hover:scale-105">
            <Heart size={18} /> Donate Now
          </button>
        </div>
      </nav>
    </header>
  );
}
