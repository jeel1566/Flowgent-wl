import React from "react";
import './ss.css';

const SuperpowerCard = ({title,description,variant,icon}) => {
   const cardClass = `sp-card ${variant}`;

   return (
    <div className={cardClass}>
        <div className="sp-icon">{icon}</div>
        <h3 className="sp-title">{title}</h3>
        <p className="sp-description">{description}</p>
    </div>
   )
};

const SuperpowersSection = () => {
    return(
        <section className="superpowers-container">
            <div className="superpowers-header">
                  <h2>Superpowers for your workflow.</h2>
        <p>Everything you need to go from a bright idea to a working automation in a heartbeat.</p>
            </div>
            <div className="bento-grid">
                <SuperpowerCard
                variant="sp-chat"
                icon="💬 LET'S TALK"
                title="AI Chat Assistant"
                description="Build your workflow like you're talking to a friend. 'Can you filter out spam emails?' Done!"
             />
             <SuperpowerCard 
          variant="sp-builder"
          icon="⚙️ BUILT-IN"
          title="Workflow Builder"
          description="A lazy canvas to see how your automation logic fits together."
        />
             <SuperpowerCard 
          variant="sp-debug"
          icon="✨ EXTRA SMART"
          title="Smart Debugging"
          description="We catch tiny mistakes before they cause any trouble, so you don't have to worry."
        />
         <SuperpowerCard 
          variant="sp-search"
          icon="🌐 ALWAYS FRESH"
          title="Web Search"
          description="Our AI stays up to date with the latest n8n nodes and API changes every single day."
        />
        <SuperpowerCard 
          variant="sp-dashboard"
          icon="🗄️ HOME BASE"
          title="Your Dashboard"
          description="Keep all your generated flows and ideas organized in one neat little workspace."
        />
            </div>
        </section>
    )
    
};

export default SuperpowersSection;