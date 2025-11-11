'use client';

export default function WhereWeWork() {
  return (
    <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-purple-900 mb-4">
            Where We Work
          </h2>
          <p className="text-lg text-purple-700 max-w-3xl mx-auto">
            Our impact spans across Asia and beyond, empowering communities through education, health, and sustainable development.
          </p>
        </div>

        {/* Map Background with Floating Labels */}
        <div className="relative bg-purple-900 rounded-2xl overflow-hidden shadow-2xl h-96 md:h-[500px] lg:h-[600px]">
          {/* World Map Background */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000"><path fill="%235a189a" d="M0,0h2000v1000H0z"/><path fill="%237c3aed" d="M300,200s100-50,200,0,150,100,150,100-50,100-150,50-100-100-100-100-50-50-100,0-100,0z"/><path fill="%237c3aed" d="M700,300s50-30,120,0,100,80,100,80-30,70-100,30-80-80-80-80-40-30-40,0z"/><path fill="%237c3aed" d="M1000,250s80-40,160,0,120,90,120,90-40,80-120,40-100-90-100-90-60-40-60,0z"/><path fill="%237c3aed" d="M1400,320s70-35,140,0,110,85,110,85-35,75-110,35-95-85-95-85-55-35-55,0z"/><path fill="%237c3aed" d="M300,500s60-30,130,0,100,70,100,70-30,60-100,30-85-70-85-70-45-30-45,0z"/><path fill="%237c3aed" d="M600,550s50-25,110,0,90,65,90,65-25,55-90,25-80-65-80-65-40-25-40,0z"/><path fill="%237c3aed" d="M900,500s60-30,120,0,100,70,100,70-30,60-100,30-85-70-85-70-45-30-45,0z"/><path fill="%237c3aed" d="M1200,550s50-25,100,0,80,60,80,60-25,55-80,25-70-60-70-60-35-25-35,0z"/><path fill="%237c3aed" d="M1500,500s60-30,120,0,100,70,100,70-30,60-100,30-85-70-85-70-45-30-45,0z"/><path fill="%237c3aed" d="M1700,300s40-20,80,0,60,50,60,50-20,45-60,20-50-50-50-50-30-20-30,0z"/></svg>')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          {/* Country Labels - Properly Aligned Grid */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Asia Region Labels - Top Section */}
            <div className="absolute top-4 left-0 right-0 flex flex-wrap justify-center gap-x-4 gap-y-2 text-white font-medium text-xs md:text-sm lg:text-base">
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Afghanistan</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Bangladesh</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Cambodia</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">India</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Indonesia</div>
            </div>

            {/* East Asia Region Labels - Second Row */}
            <div className="absolute top-16 left-0 right-0 flex flex-wrap justify-center gap-x-6 gap-y-2 text-white font-medium text-xs md:text-sm lg:text-base">
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Japan</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Korea</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Laos</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Malaysia</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Mongolia</div>
            </div>

            {/* South Asia Region Labels - Third Row */}
            <div className="absolute top-28 left-0 right-0 flex flex-wrap justify-center gap-x-4 gap-y-2 text-white font-medium text-xs md:text-sm lg:text-base">
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Myanmar</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Nepal</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Pacific Islands</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Pakistan</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Philippines</div>
            </div>

            {/* Southeast Asia Region Labels - Fourth Row */}
            <div className="absolute bottom-20 left-0 right-0 flex flex-wrap justify-center gap-x-6 gap-y-2 text-white font-medium text-xs md:text-sm lg:text-base">
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Singapore</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Sri Lanka</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Thailand</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Timor-Leste</div>
              <div className="bg-purple-800/70 px-2 py-1 rounded backdrop-blur-sm">Vietnam</div>
            </div>

            {/* USA Region Labels - Bottom */}
            <div className="absolute bottom-4 left-0 right-0 flex flex-wrap justify-center gap-x-8 text-purple-200 font-semibold text-xs md:text-sm">
              <div className="bg-purple-900/80 px-3 py-1 rounded backdrop-blur-sm border border-purple-300/30">
                San Francisco
              </div>
              <div className="bg-purple-900/80 px-3 py-1 rounded backdrop-blur-sm border border-purple-300/30">
                Washington, D.C.
              </div>
            </div>
          </div>

          {/* Optional: Subtle grid overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        {/* Optional: Scroll indicator */}
        <div className="flex justify-center mt-6">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}