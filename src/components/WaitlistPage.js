import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './wp.css'; 

const WaitlistPage = ({ waitlistCount, onJoin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); // Helps us show a "Loading..." state
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    
    if(name && email) {
      setIsSubmitting(true); 

      try {
        const API_URL = "https://formspree.io/f/xzdjlndl"; 

        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name, email: email }) 
        });

        if (response.ok) {
        
          onJoin(); // Adds +1 to our React counter
          alert(`Thanks ${name}! You are on the waitlist. Check your email soon!`);
          navigate('/'); // Send them home
        } else {
          alert("Oops! The API rejected our request. Please try again.");
        }
      } catch (error) {
        console.error("API Error:", error);
        alert("Something went wrong connecting to the server.");
      } finally {
        setIsSubmitting(false); 
      }

    } else {
      alert("Please fill out both your name and email.");
    }
  };

  return (
    <div className="waitlist-container">
      <h2 className="waitlist-title">Join the future of friendly automation.</h2>
      
      <div className="waitlist-badge">
        👥 Our Growing Community: {waitlistCount.toLocaleString()} Members
      </div>

      <form onSubmit={handleSubmit} className="waitlist-form">
        <input 
          type="text" 
          placeholder="What's your name?" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="waitlist-input"
          required
        />
        <input 
          type="email" 
          placeholder="Where can we reach you?" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="waitlist-input"
          required
        />
        
        <button type="submit" className="primary-btn waitlist-btn" disabled={isSubmitting}>
          {isSubmitting ? "Sending to API..." : "Count Me In!"}
        </button>
      </form>
    </div>
  );
};

export default WaitlistPage;
