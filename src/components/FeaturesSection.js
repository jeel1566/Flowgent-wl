import React from "react";
import "./fS.css";


const FeatureCard = ({icon, title, description}) => {
    return (
        <div className="feature-card">
            <div className="feature-icon">{icon}</div>
            <h3 className="feature-title">{title}</h3>
            <p className="feature-description">{description}</p>
        </div>
    );
};
const featureSection = () => {
    const featureList =  [
    { icon: "💡", title: "Think", description: "It breaks down your request into simple, logical pieces." },
    { icon: "🔍", title: "Research", description: "It looks up the best ways to connect your favorite apps." },
    { icon: "📈", title: "Analyze", description: "It maps out how data should flow between services smoothly." },
    { icon: "📝", title: "Ask", description: "If anything is unclear, it asks you a quick follow-up question." },
    { icon: "🪄", title: "Build", description: "It hands you the ready-to-use n8n file. Easy as that!" }
  ];
return(
    <section className="feature-section">
        <div className="feature-header">
             <h2>Meet Your 5-Step AI Helper</h2>
        <p>Our friendly AI brain takes your ideas through a thoughtful process to make sure every automation works perfectly.</p>
        </div>
        <div className="feature-grid">
            {featureList.map((feature, index) => (
                <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                />
            ))}
        </div>
    </section>
)
}
export default featureSection;