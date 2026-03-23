import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import FeaturesSection from './components/FeaturesSection.js';
import SuperpowersSection from './components/SuperpowersSection.js';
import WaitlistPage from './components/WaitlistPage.js';
import Footer from './components/Footer.js';

function App() {
  const [waitlistCount, setWaitlistCount] = useState(1245);

  const handleJoinWaitlist = () => {
    setWaitlistCount(prevCount => prevCount + 1);
  };

  return (
    <Router>
      <div className='app-container'>
        
        <nav className='navbar'>
          <Link to="/" className='logo' style={{ textDecoration: 'none' }}>Flowgent</Link>
          <div className='nav-links'>
            <a href="#problem">Problem</a>
            <a href="#solution">Solution</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
          <Link to="/join">
            <button className='nav-btn'>Get Started</button>
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={
            <>
              <main className='hero'>
                <div className='hero-badge'>
                  <span>🟢WE'RE OPENING SOON - COME JOIN THE WAITLIST</span>
                </div> 
                <h1 className='hero-title'>
                  From <span className="text-highlight">Raw Ideas </span> to automation
                </h1>
                <p className="hero-subtitle">
                  No more staring at blank screens. Tell us what you need in plain <br/>
                  English, and we'll whip up the n8n automation for you.
                </p>
                
                <div className="hero-cta-group">
                  <Link to="/join">
                    <button className="primary-btn">Get Early Access</button>
                  </Link>

                  <div className="social-proof">
                    <div className="avatars">
                      <div className="avatar">🧑</div>
                      <div className="avatar">👩</div>
                      <div className="avatar">🧔</div>
                    </div>
                    <span className="social-text">Join <strong>{waitlistCount.toLocaleString()} others</strong> today!</span>
                  </div>
                </div>
              </main>

              <FeaturesSection />
              <SuperpowersSection/>
               <Footer/>
            </>
          } />

          <Route path="/join" element={
            <WaitlistPage 
              waitlistCount={waitlistCount} 
              onJoin={handleJoinWaitlist} 
            />
            
          } />

         
        </Routes>

      </div>
    </Router>
  );
}

export default App;
