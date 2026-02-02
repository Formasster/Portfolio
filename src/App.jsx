import { useState } from 'react'
import './App.css'
import NavBar  from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'


function App() {

  return (
    <div>
      <NavBar />
      <Hero />
      <Projects />
    </div>
  );
}

export default App
