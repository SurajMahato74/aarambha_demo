import { Facebook, Instagram, Linkedin, Youtube, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center font-bold">
                A
              </div>
              <span className="font-bold text-lg">Aarambha</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A youth-driven foundation empowering education, equality, and opportunities across Nepal.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Useful Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-primary transition">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition">About Us</a></li>
              <li><a href="#projects" className="hover:text-primary transition">Our Work</a></li>
              <li><a href="#events" className="hover:text-primary transition">Events</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Get Involved</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary transition">Donate</a></li>
              <li><a href="#volunteer" className="hover:text-primary transition">Volunteer</a></li>
              <li><a href="#" className="hover:text-primary transition">Report Dropout</a></li>
              <li><a href="#" className="hover:text-primary transition">Join as Member</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-orange-600 transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-orange-600 transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-orange-600 transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-orange-600 transition">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Aarambha Foundation. All Rights Reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              Designed with <Heart size={16} className="text-primary" /> for communities in Nepal
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
