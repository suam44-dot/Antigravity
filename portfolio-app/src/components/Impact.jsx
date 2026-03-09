import React, { useEffect, useRef } from 'react';
import './Impact.css';

const Impact = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);

    return (
        <section className="approach-section container" id="approach" ref={sectionRef}>
            <div className="divider"></div>

            <div className="approach-layout">
                <div className="approach-title-col approach-animate">
                    <h2 className="section-title">A Holistic<br />Approach</h2>
                </div>

                <div className="approach-content-col approach-animate delay-1">
                    <div className="metrics-block">
                        <span className="metric-large">8.1%</span>
                        <span className="metric-label">Conversion Lift via Personalization</span>
                    </div>

                    <p className="approach-text">
                        By optimizing the Crema.fit architecture and implementing AI-driven personalized UI enhancements, we drove a significant increase in bottom-line revenue. Design is not just aesthetic; it's a measurable business asset. We bridge the gap between generative output and user experience.
                    </p>

                    <div className="approach-image">
                        <img src="/assets/impact_ui_1772975546322.png" alt="UI Optimization" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Impact;
