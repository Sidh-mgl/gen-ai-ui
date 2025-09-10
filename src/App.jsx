import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/navbar/navbar';
import HeroSection from './components/hero/hero';
import About from './components/about/about';
import Contact from './components/contact/contact';
import HowItWorks from './components/HowItWorks/HowItWorks';
import Register from './components/register/register';
import Login from './components/login/Login';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home page route */}
        <Route path="/" element={
          <>
            <HeroSection />
            <HowItWorks />
            <About />
            <Contact />
          </>
        } />
        
        {/* Register page route */}
        <Route path="/register" element={<Register />} />
        
        {/* Login page route - you'll need to create this component */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
