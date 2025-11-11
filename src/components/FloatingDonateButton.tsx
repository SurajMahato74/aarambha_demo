import { Heart } from 'lucide-react';

export default function FloatingDonateButton() {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50">
      <button className="bg-primary hover:bg-orange-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110">
        <Heart size={24} />
      </button>
    </div>
  );
}