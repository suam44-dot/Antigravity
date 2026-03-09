import React, { useEffect, useRef } from 'react';
import './Workflow.css';

const Workflow = () => {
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

        const elements = document.querySelectorAll('.eco-animate');
        elements.forEach(el => observer.observe(el));

        return () => elements.forEach(el => observer.unobserve(el));
    }, []);

    return (
        <section className="ecosystem-section container" id="workflow" ref={sectionRef}>
            <div className="divider"></div>

            <div className="eco-header eco-animate">
                <h2 className="section-title">Our<br />Ecosystem</h2>
            </div>

            <div className="eco-grid">
                <div className="eco-card eco-animate">
                    <div className="eco-img-box">
                        <img src="/assets/workflow_bg_1772975521039.png" alt="Requirements" />
                    </div>
                    <div className="eco-text">
                        <h4>Requirements</h4>
                        <p>Analyzing brand guidelines, identifying target conversion metrics, and determining the visual hypothesis.</p>
                    </div>
                </div>

                <div className="eco-card eco-animate delay-1">
                    <div className="eco-img-box">
                        <img src="/assets/hero_bg_1772975417075.png" alt="Architecture" />
                    </div>
                    <div className="eco-text">
                        <h4>Architecture</h4>
                        <p>Constructing custom pipelines leveraging advanced ControlNet stacks and targeted LoRA models.</p>
                    </div>
                </div>

                <div className="eco-card eco-animate delay-2">
                    <div className="eco-img-box">
                        <img src="/assets/beauty_texture_1772975446198.png" alt="Refinement" />
                    </div>
                    <div className="eco-text">
                        <h4>Refinement</h4>
                        <p>Generating base compositions, followed by granular inpainting to correct flaws and hit brand aesthetics.</p>
                    </div>
                </div>

                <div className="eco-card eco-animate delay-3">
                    <div className="eco-img-box">
                        <img src="/assets/commerce_ui_1772975501942.png" alt="Synthesis" />
                    </div>
                    <div className="eco-text">
                        <h4>Synthesis</h4>
                        <p>Integrating final assets into modular UI components and running tests to measure checkout lifts.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Workflow;
