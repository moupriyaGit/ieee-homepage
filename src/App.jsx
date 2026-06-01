import React from 'react'
import Nav from './Comp/Nav'
import Carousel from './Comp/Carousel'
import About from './Comp/About';
import AboutUs from './Comp/AboutUs';
import Highlights from './Comp/High';
import High from './Comp/High';
import Bridge from './Comp/Bridge';
import Collab from './Comp/Collab';
import Footer from './Comp/Footer';

const App = () => {

   const events = [
  {
    id: 1,
    title: "NVISION",
    tagline: "Exploring Innovation and Technology",
    image: "https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2FNvision.jpeg&w=1920&q=75",
  },
  {
    id: 2,
    title: "EPOCH",
    tagline: "A Celebration of Ideas and Engineering",
    image: "https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2Fepoch1.jpeg&w=1920&q=75",
  },
  {
    id: 3,
    title: "CREALTE",
    tagline: "Transforming Creativity into Reality",
    image: "https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2FcreAlte.jpeg&w=1920&q=75",
  },
  {
    id: 4,
    title: "HackHustle",
    tagline: "Flagship Hackathon for Future Innovators",
    image: "https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2Fhackhustle1.jpeg&w=1920&q=75",
  },
  {
    id: 5,
    title: "PCB Decoded",
    tagline: "Understanding the Art of Circuit Design",
    image: "https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2Fpcb-decoded.jpeg&w=1920&q=75",
  },
  {
    id: 6,
    title: "TechX",
    tagline: "Technology, Learning, and Innovation",
    image: "https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2FtechX.jpg&w=1920&q=75",
  },
  {
    id: 7,
    title: "SDV 2.0",
    tagline: "Software Defined Vehicles and Future Mobility",
    image: "https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2Fsdv.jpg&w=1920&q=75",
  },
];


  return (
    <div className='h-screen w-full'>
     <Nav />
     <Carousel events={events} />
     <About />
     <AboutUs />
     <Bridge />
     <High />
     <Collab />
     <Footer />
    </div>
  )
}

export default App