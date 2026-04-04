import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ContactFooter from "./components/ContactFooter"; // ✅ updated import
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <ContactFooter /> {/* ✅ updated component */}
    </div>
  );
}

export default App;