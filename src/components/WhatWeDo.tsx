import { CheckCircle2 } from "lucide-react";

const initiatives = [
  "School Dropout Prevention",
  "Women Empowerment",
  "Youth Leadership",
  "Rural Outreach",
  "Scholarship Programs",
  "Community Development",
];

export default function WhatWeDo() {
  return (
    <section id="work" className="py-20 bg-gradient-to-r from-blue-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Dynamic Overlapping Images */}
          <div className="relative h-[500px] animate-fade-in">
            {/* Top-left: Rotated hexagon-style */}
            <div className="absolute left-0 top-0 w-64 h-64 rounded-3xl overflow-hidden shadow-xl border-4 border-primary rotate-6 hover:rotate-0 transition-transform duration-500 z-10">
              <img
                src="https://images.pexels.com/photos/5905950/pexels-photo-5905950.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Education in action"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Top-right: Circle image */}
            <div className="absolute right-8 top-12 w-56 h-56 rounded-full overflow-hidden shadow-xl border-4 border-secondary -rotate-6 hover:rotate-0 transition-transform duration-500 z-20">
              <img
                src="https://images.pexels.com/photos/8199553/pexels-photo-8199553.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Youth empowerment"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom: Smooth rectangle */}
            <div className="absolute left-12 bottom-0 w-72 h-64 rounded-2xl overflow-hidden shadow-xl border-4 border-primary rotate-3 hover:rotate-0 transition-transform duration-500 z-10">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&q=80"
                alt="Community outreach"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6 animate-slideUp">
            <h2 className="text-4xl font-bold text-gray-800">
              Our Work for Change
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We tackle educational inequality from multiple angles through our integrated approach, 
              reaching children, women, youth, and rural communities across Nepal.
            </p>

            {/* Initiatives List */}
            <div className="space-y-3">
              {initiatives.map((initiative) => (
                <div key={initiative} className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{initiative}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              See All Our Programs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}