import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const events = [
  {
    title: 'Youth Leadership Summit 2025',
    date: 'March 15, 2025',
    location: 'Kathmandu Convention Center',
    image: 'https://images.pexels.com/photos/7298812/pexels-photo-7298812.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'An inspiring two-day summit bringing together young leaders for workshops and networking.',
  },
  {
    title: 'Back-to-School Scholarship Drive',
    date: 'April 20, 2025',
    location: 'Pokhara',
    image: 'https://images.pexels.com/photos/8582460/pexels-photo-8582460.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Help us distribute scholarships to 100+ students from underprivileged backgrounds.',
  },
  {
    title: 'Community Awareness Walkathon',
    date: 'May 10, 2025',
    location: 'Lalitpur',
    image: 'https://images.pexels.com/photos/8801985/pexels-photo-8801985.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Join us for a community walkathon to raise awareness about school dropouts.',
  },
  {
    title: 'Women in Education Panel',
    date: 'June 5, 2025',
    location: 'Online',
    image: 'https://images.pexels.com/photos/7974293/pexels-photo-7974293.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Hear from successful women leaders about education and empowerment.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 animate-slideUp">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Latest Events
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Join us at our upcoming events to learn, connect, and make a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {events.map((event, idx) => (
            <div key={idx} className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition animate-slideUp" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-3 group-hover:text-primary transition">
                  {event.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <a href="#" className="inline-flex items-center gap-2 text-primary hover:text-orange-600 font-semibold text-sm">
                  Read More <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105 flex items-center gap-2 mx-auto">
            See All Events <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
