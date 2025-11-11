import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'Living the DREAM for low-income Grade 6 Students',
    description: 'This Project will provide financial support to underprivileged but talented elementary graduates to go through secondary education. The beneficiaries will receive scholarships, school supplies, and mentorship programs to ensure they complete their education.',
    organization: 'Gawad Pangarap Foundation, Inc',
    goalAmount: 1000000,
    currentAmount: 262470,
    donorsCount: 89,
    progress: 26.2,
  },
  {
    id: 2,
    title: 'Women Empowerment Initiative',
    description: 'Creating opportunities for women through skill development and leadership training. This program aims to provide vocational training, business development support, and leadership skills to empower women in rural communities.',
    organization: 'Aarambha Foundation',
    goalAmount: 750000,
    currentAmount: 145200,
    donorsCount: 45,
    progress: 19.4,
  },
  {
    id: 3,
    title: 'Youth Leadership Academy',
    description: 'Building the next generation of leaders through comprehensive training programs. Young leaders will receive training in public speaking, community organizing, and social entrepreneurship.',
    organization: 'Aarambha Foundation',
    goalAmount: 500000,
    currentAmount: 98750,
    donorsCount: 32,
    progress: 19.8,
  },
  {
    id:  4,
    title: 'Education Access Initiative',
    description: 'Providing scholarships and resources to underprivileged students. This program ensures that financial constraints do not prevent talented students from accessing quality education.',
    organization: 'Education for All Nepal',
    goalAmount: 1200000,
    currentAmount: 756000,
    donorsCount: 156,
    progress: 63.0,
  },
];

export default function Projects() {
  const [donationAmounts, setDonationAmounts] = useState<{[key: number]: string}>({});
  const [expandedProjects, setExpandedProjects] = useState<Set<number>>(new Set());
  const [showAllProjects, setShowAllProjects] = useState(false);

  const setDonationAmount = (projectId: number, amount: string) => {
    setDonationAmounts(prev => ({ ...prev, [projectId]: amount }));
  };

  const toggleExpanded = (projectId: number) => {
    const newExpanded = new Set(expandedProjects);
    newExpanded.has(projectId) ? newExpanded.delete(projectId) : newExpanded.add(projectId);
    setExpandedProjects(newExpanded);
  };

  return (
    <section id="projects" className="py-8 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Mobile Title */}
        <div className="text-center mb-8 sm:mb-12 lg:hidden">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 text-gray-800">Our Featured Projects</h2>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left: Project List */}
            <div className="space-y-4 animate-slideUp">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 lg:mb-12 text-gray-800">Our Featured Projects</h2>
              <div className="space-y-3">
                {projects.slice(0, showAllProjects ? projects.length : 3).map((project) => (
                  <div key={project.id} className="group p-4 rounded-lg bg-white border border-gray-200 hover:border-primary transition-all hover:shadow-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="text-sm lg:text-base font-semibold mb-1 text-gray-800 group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">by {project.organization}</p>
                        <p className="text-xs text-gray-600 mb-2">
                          {project.description.length > 80 ? project.description.substring(0, 80) + '...' : project.description}
                        </p>
                      </div>
                      <button onClick={() => toggleExpanded(project.id)} className="text-primary hover:text-orange-600 transition-colors p-1">
                        <ArrowRight className={`h-4 w-4 transform transition-transform ${expandedProjects.has(project.id) ? 'rotate-90' : ''}`} />
                      </button>
                    </div>

                    {expandedProjects.has(project.id) && (
                      <p className="text-xs text-gray-600 mb-3">{project.description}</p>
                    )}

                    <div className="flex items-center gap-2">
                      <div className="text-xs text-gray-600 whitespace-nowrap">{project.progress}% • {project.donorsCount} donors</div>
                      <div className="flex-1">
                        <div className="w-full bg-gray-200 rounded-full h-1">
                          <div className="bg-gradient-to-r from-primary to-orange-500 h-1 rounded-full" style={{ width: `${Math.min(project.progress, 100)}%` }}></div>
                        </div>
                      </div>
                      <div className="flex-1 relative">
                        <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs">₹</span>
                        <input
                          type="number"
                          placeholder="Amount"
                          value={donationAmounts[project.id] || ''}
                          onChange={(e) => setDonationAmount(project.id, e.target.value)}
                          className="w-full pl-6 pr-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-primary focus:border-primary"
                          min="1"
                        />
                      </div>
                      <button
                        onClick={() => console.log('Donate', project.id, donationAmounts[project.id])}
                        className="bg-primary hover:bg-orange-600 text-white px-3 py-1 rounded text-xs font-semibold transition transform hover:scale-105 whitespace-nowrap"
                      >
                        Donate
                      </button>
                    </div>
                  </div>
                ))}

                {!showAllProjects && projects.length > 3 && (
                  <div className="text-center mt-6">
                    <a href="/projects" className="inline-flex items-center gap-2 bg-primary hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold text-sm transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
                      View All Projects <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Circular Layout */}
            <div className="relative h-[700px] flex items-center justify-center">
              <div className="relative w-full h-full max-w-lg mx-auto">

                {/* Center Circle */}
                <div className="absolute w-64 h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden shadow-xl border-6 border-primary left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <img src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&q=80" alt="Main" className="w-full h-full object-cover" />
                </div>

                {/* Orbital Circles Container */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

                  {/* Top */}
                  <div className="absolute w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer pointer-events-auto
                    left-1/2 -translate-x-1/2 -top-48 lg:-top-56">
                    <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300&q=80" alt="Project 1" className="w-full h-full object-cover" />
                  </div>

                  {/* Top Right */}
                  <div className="absolute w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer pointer-events-auto
                    -translate-x-1/2 -translate-y-1/2
                    left-[calc(50%+7rem)] top-[calc(50%-7rem)]
                    lg:left-[calc(50%+9rem)] lg:top-[calc(50%-9rem)]">
                    <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=300&q=80" alt="Project 2" className="w-full h-full object-cover" />
                  </div>

                  {/* Bottom Right */}
                  <div className="absolute w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer pointer-events-auto
                    -translate-x-1/2 -translate-y-1/2
                    left-[calc(50%+7rem)] top-[calc(50%+7rem)]
                    lg:left-[calc(50%+9rem)] lg:top-[calc(50%+9rem)]">
                    <img src="https://images.unsplash.com/photo-1523050854073-702d18b0d3b7?w=300&q=80" alt="Project 3" className="w-full h-full object-cover" />
                  </div>

                  {/* Bottom Left */}
                  <div className="absolute w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer pointer-events-auto
                    -translate-x-1/2 -translate-y-1/2
                    left-[calc(50%-7rem)] top-[calc(50%+7rem)]
                    lg:left-[calc(50%-9rem)] lg:top-[calc(50%+9rem)]">
                    <img src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=300&q=80" alt="Project 4" className="w-full h-full object-cover" />
                  </div>

                  {/* Top Left */}
                  <div className="absolute w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer pointer-events-auto
                    -translate-x-1/2 -translate-y-1/2
                    left-[calc(50%-7rem)] top-[calc(50%-7rem)]
                    lg:left-[calc(50%-9rem)] lg:top-[calc(50%-9rem)]">
                    <img src="https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=300&q=80" alt="Project 5" className="w-full h-full object-cover" />
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="relative h-[350px] sm:h-[500px] flex items-center justify-center mb-8 sm:mb-12">
            <div className="relative w-full h-full max-w-sm mx-auto">
              <div className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow-xl border-4 border-primary left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <img src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&q=80" alt="Main" className="w-full h-full object-cover" />
              </div>

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer left-1/2 -translate-x-1/2 -top-40 sm:-top-48">
                  <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300&q=80" alt="Project 1" className="w-full h-full object-cover" />
                </div>
                <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer -translate-x-1/2 -translate-y-1/2 left-[calc(50%+5rem)] top-[calc(50%-5rem)] sm:left-[calc(50%+6rem)] sm:top-[calc(50%-6rem)]">
                  <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=300&q=80" alt="Project 2" className="w-full h-full object-cover" />
                </div>
                
                <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer -translate-x-1/2 -translate-y-1/2 left-[calc(50%+5rem)] top-[calc(50%+5rem)] sm:left-[calc(50%+6rem)] sm:top-[calc(50%+6rem)]">
                  <img src="https://images.unsplash.com/photo-1523050854073-702d18b0d3b7?w=300&q=80" alt="Project 3" className="w-full h-full object-cover" />
                </div>
                <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer -translate-x-1/2 -translate-y-1/2 left-[calc(50%-5rem)] top-[calc(50%+5rem)] sm:left-[calc(50%-6rem)] sm:top-[calc(50%+6rem)]">
                  <img src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=300&q=80" alt="Project 4" className="w-full h-full object-cover" />
                </div>
                <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-lg border-2 border-secondary hover:scale-110 transition-transform cursor-pointer -translate-x-1/2 -translate-y-1/2 left-[calc(50%-5rem)] top-[calc(50%-5rem)] sm:left-[calc(50%-6rem)] sm:top-[calc(50%-6rem)]">
                  <img src="https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=300&q=80" alt="Project 5" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 animate-slideUp">
            {projects.slice(0, showAllProjects ? projects.length : 3).map((project) => (
              <div key={project.id} className="group p-3 rounded-lg bg-white border border-gray-200 hover:border-primary transition-all hover:shadow-lg">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold mb-1 text-gray-800 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-xs text-gray-500 mb-2">by {project.organization}</p>
                    <p className="text-xs text-gray-600 mb-2">
                      {project.description.length > 60 ? project.description.substring(0, 60) + '...' : project.description}
                    </p>
                  </div>
                  <button onClick={() => toggleExpanded(project.id)} className="text-primary hover:text-orange-600 transition-colors p-1">
                    <ArrowRight className={`h-4 w-4 transform transition-transform ${expandedProjects.has(project.id) ? 'rotate-90' : ''}`} />
                  </button>
                </div>

                {expandedProjects.has(project.id) && <p className="text-xs text-gray-600 mb-3">{project.description}</p>}

                <div className="flex items-center gap-2">
                  <div className="text-xs text-gray-600 whitespace-nowrap">{project.progress}% • {project.donorsCount} donors</div>
                  <div className="flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <div className="bg-gradient-to-r from-primary to-orange-500 h-1 rounded-full" style={{ width: `${Math.min(project.progress, 100)}%` }}></div>
                    </div>
                  </div>
                  <div className="flex-1 relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs">₹</span>
                    <input
                      type="number"
                      placeholder="Amount"
                      value={donationAmounts[project.id] || ''}
                      onChange={(e) => setDonationAmount(project.id, e.target.value)}
                      className="w-full pl-6 pr-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-primary focus:border-primary"
                      min="1"
                    />
                  </div>
                  <button
                    onClick={() => console.log('Donate', project.id, donationAmounts[project.id])}
                    className="bg-primary hover:bg-orange-600 text-white px-3 py-1 rounded text-xs font-semibold transition transform hover:scale-105 whitespace-nowrap"
                  >
                    Donate
                  </button>
                </div>
              </div>
            ))}

            {!showAllProjects && projects.length > 3 && (
              <div className="text-center mt-6">
                <a href="/projects" className="inline-flex items-center gap-2 bg-primary hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold text-sm transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
                  View All Projects <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}