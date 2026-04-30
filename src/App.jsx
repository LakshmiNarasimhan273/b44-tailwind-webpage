import React from 'react'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero"
import About from "./components/About"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Contact from "./components/Contact"
import Footer from "./components/Footer";

const App = () => {
  const portfolioData = {
    name: "Narasimhan",
    role: "Mentor",
    projects: [
      { title: "Microservice Application", tech: "Node & Express" },
      { title: "ECommerce Application", tech: "React" },
      { title: "LMS Application", tech: "JavaScript" }
    ],
    experience: [
      { company: "Tech Corp", year: "2024", role: "Mentor" },
      { company: "Freelancer", year: "2025", role: "Developer" },
      { company: "Google", year: "2023", role: "Developer" }
    ]
  }
  return (
    <div>
      <Navbar name={portfolioData.name} />
      <Hero name={portfolioData.name} role={portfolioData.role} />
      <About />
      <Experience datas={portfolioData.experience} />
      <Projects datas={portfolioData.projects} />
      <Contact />
      <Footer />
    </div>
  )
}

export default App