import TopHeader from './components/TopHeader';
import MainHeader from './components/MainHeader';
import Hero from './components/Hero';
import Projects from './components/ProjectList';
import About from './components/About';
import WhatWeDo from './components/WhatWeDo';
import MissionVision from './components/MissionVision';
import Map from './components/Map';
import Volunteer from './components/Volunteer';
import Events from './components/Events';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <Hero />
      <Projects />
      <About />
      <WhatWeDo />
      <MissionVision />
      <Map />
      <Volunteer />
      <Events />
      <Footer />
    </div>
  );
}

export default App;
