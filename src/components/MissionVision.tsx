
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function MissionVision() {
  const [expandedMission, setExpandedMission] = useState(true);
  const [expandedVision, setExpandedVision] = useState(false);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
          Our Mission & Vision
        </h2>

        {/* Desktop Layout: Two Columns */}
        <div className="hidden lg:block">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column: Static Data - Two Columns in One Row */}
            <div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: '500+', label: 'Students Reached' },
                  { number: '50+', label: 'Active Volunteers' },
                  { number: '15+', label: 'Communities Served' },
                ].map((stat, idx) => (
                  <div key={idx} className="text-center p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg hover:shadow-lg transition">
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Mission and Vision - Expandable/Collapsible */}
            <div className="space-y-6">
              {/* Mission */}
              <div className="border-2 border-primary rounded-lg overflow-hidden animate-slideUp">
                <button
                  onClick={() => setExpandedMission(!expandedMission)}
                  className="w-full p-6 bg-gradient-to-r from-primary to-orange-500 text-white flex items-center justify-between hover:shadow-lg transition"
                >
                  <h3 className="text-2xl font-bold">Our Mission</h3>
                  <ChevronDown
                    size={28}
                    className={`transition-transform ${expandedMission ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedMission && (
                  <div className="p-6 bg-white text-gray-700 leading-relaxed">
                    <p className="text-lg">
                      To create a society where every child has access to quality education and the opportunity to develop their full potential. We are committed to reducing school dropouts, empowering youth as leaders and changemakers, and building strong communities through education and engagement.
                    </p>
                  </div>
                )}
              </div>

              {/* Vision */}
              <div className="border-2 border-secondary rounded-lg overflow-hidden animate-slideUp">
                <button
                  onClick={() => setExpandedVision(!expandedVision)}
                  className="w-full p-6 bg-gradient-to-r from-secondary to-blue-600 text-white flex items-center justify-between hover:shadow-lg transition"
                >
                  <h3 className="text-2xl font-bold">Our Vision</h3>
                  <ChevronDown
                    size={28}
                    className={`transition-transform ${expandedVision ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedVision && (
                  <div className="p-6 bg-white text-gray-700 leading-relaxed">
                    <p className="text-lg">
                      A Nepal where educational inequality is eliminated, youth are empowered to lead social change, and every community has the resources and knowledge to support the holistic development of its young people. We envision a future built on education, equality, and opportunity.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout: Stacked with Expand/Collapse */}
        <div className="lg:hidden space-y-6">
          <div className="border-2 border-primary rounded-lg overflow-hidden animate-slideUp">
            <button
              onClick={() => setExpandedMission(!expandedMission)}
              className="w-full p-6 bg-gradient-to-r from-primary to-orange-500 text-white flex items-center justify-between hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-bold">Our Mission</h3>
              <ChevronDown
                size={28}
                className={`transition-transform ${expandedMission ? 'rotate-180' : ''}`}
              />
            </button>
            {expandedMission && (
              <div className="p-6 bg-white text-gray-700 leading-relaxed">
                <p className="text-lg">
                  To create a society where every child has access to quality education and the opportunity to develop their full potential. We are committed to reducing school dropouts, empowering youth as leaders and changemakers, and building strong communities through education and engagement.
                </p>
              </div>
            )}
          </div>

          <div className="border-2 border-secondary rounded-lg overflow-hidden animate-slideUp">
            <button
              onClick={() => setExpandedVision(!expandedVision)}
              className="w-full p-6 bg-gradient-to-r from-secondary to-blue-600 text-white flex items-center justify-between hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-bold">Our Vision</h3>
              <ChevronDown
                size={28}
                className={`transition-transform ${expandedVision ? 'rotate-180' : ''}`}
              />
            </button>
            {expandedVision && (
              <div className="p-6 bg-white text-gray-700 leading-relaxed">
                <p className="text-lg">
                  A Nepal where educational inequality is eliminated, youth are empowered to lead social change, and every community has the resources and knowledge to support the holistic development of its young people. We envision a future built on education, equality, and opportunity.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
