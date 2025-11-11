import { Users, Heart, Briefcase } from 'lucide-react';

export default function Volunteer() {
  return (
    <section id="volunteer" className="py-20 bg-gradient-to-r from-primary to-orange-500 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slideUp">
            <img
              src="https://images.pexels.com/photos/7974307/pexels-photo-7974307.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Volunteers"
              className="w-full rounded-lg shadow-xl"
            />
          </div>

          <div className="animate-slideUp">
            <h2 className="text-4xl font-bold mb-6">
              Join the Movement
            </h2>
            <p className="text-lg leading-relaxed mb-8">
              Be a Volunteer or Member and become part of a growing community dedicated to transforming lives through education and youth empowerment. Whether you have a few hours or want to make a long-term commitment, we need you.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center">
                    <Heart size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Volunteer</h3>
                  <p>Contribute your skills and time to make a direct impact in students' lives.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center">
                    <Users size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Join as Member</h3>
                  <p>Become an official member and have a say in our organization's direction.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center">
                    <Briefcase size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Professional Support</h3>
                  <p>Share your expertise as a mentor, consultant, or board member.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <button className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105">
                Become a Volunteer
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105">
                Join as Member
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
