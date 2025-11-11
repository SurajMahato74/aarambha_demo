import { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';

interface MainHeaderProps {
  showHeader: boolean;
}

export default function MainHeader({ showHeader }: MainHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMenuOpen && !target.closest('#mobile-sidebar') && !target.closest('.menu-button')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const menuItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#stories', label: 'Stories' },
    { href: '#volunteer', label: 'Volunteer' },
    { href: '#events', label: 'Events' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <>
      <header className="fixed left-0 right-0 top-6 sm:top-4 z-40 bg-white shadow-md" style={{ zIndex: 40 }}>
        <nav className="bg-white px-2 sm:px-4 py-2 sm:py-3 border-b border-gray-100">
          <div className="max-w-7xl mx-auto flex justify-between items-center h-12 sm:h-14">
            <div className="flex items-center h-full justify-center">
              <img
                src="/img/logo_aarambha.png"
                alt="Aarambha Logo"
                className="w-40 sm:w-18 md:w-20 lg:w-28 h-auto sm:h-7 md:h-8 lg:h-10 object-contain"
              />
            </div>

            <button
              onClick={toggleMenu}
              className="md:hidden text-gray-700 p-1 menu-button"
            >
              <Menu size={20} />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-gray-700 hover:text-primary font-medium transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
              <button className="bg-primary hover:bg-orange-600 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition transform hover:scale-105 text-sm sm:text-base">
                Donate Now
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Sliding Sidebar */}
      <div
        id="mobile-sidebar"
        className={`fixed top-0 right-0 h-screen w-[40%] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          width: '40vw',
          maxWidth: '400px',
          minWidth: '280px',
          zIndex: 99999,
          backgroundColor: '#ffffff'
        }}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <span className="font-bold text-xl text-gray-800 tracking-wide">MENU</span>
          <button
            onClick={closeMenu}
            className="text-gray-600 hover:text-gray-800 transition p-2 hover:bg-gray-100 rounded-full"
          >
            <X size={24} />
          </button>
        </div>

        {/* Sidebar Menu Items */}
        <nav className="p-6 flex-1">
          <ul className="space-y-1">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block text-gray-800 hover:text-white hover:bg-primary px-4 py-3 rounded-lg transition duration-200 group font-medium text-lg tracking-wide"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-6 border-t border-gray-200">
          <button className="w-full bg-primary hover:bg-orange-600 text-white px-6 py-4 rounded-lg font-bold transition flex items-center justify-center gap-2 text-lg tracking-wide">
            <Heart size={20} />
            DONATE NOW
          </button>
        </div>

        {/* Backdrop */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            style={{ zIndex: 9998 }}
            onClick={closeMenu}
          />
        )}
      </div>
    </>
  );
}