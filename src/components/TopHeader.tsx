import { MessageCircle } from 'lucide-react';

export default function TopHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary to-secondary text-white py-1 px-2 sm:px-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-xs sm:text-sm">
        <div className="flex gap-2 sm:gap-6">
          <a href="tel:+977-1-4123456" className="hover:text-gray-200 transition font-bold hidden sm:block">
            📞 <span className="hidden sm:inline">+977-1-4123456</span>
            <span className="sm:hidden">Call</span>
          </a>
          <a href="mailto:info@aarambha.org" className="hover:text-gray-200 transition font-bold hidden sm:block">
            📧 <span className="hidden sm:inline">info@aarambha.org</span>
            <span className="sm:hidden">Email</span>
          </a>
          <button className="group hover:text-gray-200 transition flex items-center px-1 sm:px-2 py-0.5 rounded-full hover:bg-white hover:bg-opacity-20 transform hover:scale-105 duration-200 text-xs font-black sm:hidden">
            <span className="group-hover:font-extrabold">Donate</span>
          </button>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="w-px h-3 sm:h-4 bg-white bg-opacity-30"></div>
          <button className="group hover:text-gray-200 transition flex items-center px-1 sm:px-2 py-0.5 rounded-full hover:bg-white hover:bg-opacity-20 transform hover:scale-105 duration-200 text-xs font-black">
            <span className="group-hover:font-extrabold">Be a Volunteer</span>
          </button>
          <div className="w-px h-3 sm:h-4 bg-white bg-opacity-30"></div>
          <button className="group hover:text-gray-200 transition flex items-center px-1 sm:px-2 py-0.5 rounded-full hover:bg-white hover:bg-opacity-20 transform hover:scale-105 duration-200 text-xs font-black">
            <span className="group-hover:font-extrabold">Report School Dropout</span>
          </button>
        </div>
      </div>
    </header>
  );
}