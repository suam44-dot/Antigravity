import React, { useEffect, useRef } from 'react';
import './SelectedWorks.css';

const works = [
    {
        id: 1,
        title: "AI Model Gen",
        client: "Luna",
        desc: "Virtual Persona & Brand Ambassador",
        image: "/assets/virtual_model_luna_1772975430942.png",
        layout: "grid-item-large"
    },
    {
        id: 3,
        title: "Beauty & Cosmetics",
        client: "Lumière",
        desc: "Macro Texture Generation",
        image: "/assets/beauty_texture_1772975446198.png",
        layout: "grid-item-small"
    },
    {
        id: 2,
        title: "Fashion Campaigns",
        client: "Noir",
        desc: "Location & Mood Synthesis",
        image: "/assets/fashion_lookbook_1772975472085.png",
        layout: "grid-item-full"
    },
    {
        id: 4,
        title: "Extreme Upscaling",
        client: "Archival",
        desc: "4K Thread-Level Restoration",
        image: "/assets/extreme_upscaling_1772975486817.png",
        layout: "grid-item-square"
    },
    {
        id: 5,
        title: "Commerce UI/UX",
        client: "Crema",
        desc: "Data-Driven Journey Design",
        image: "/assets/commerce_ui_1772975501942.png",
        layout: "grid-item-portrait"
    }
];

const SelectedWorks = () => {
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
            { threshold: 0.1 }
        );

        const elements = document.querySelectorAll('.works-animate');
        elements.forEach(el => observer.observe(el));

        return () => elements.forEach(el => observer.unobserve(el));
    }, []);

    return (
        <section className="works-section container" id="work" ref={sectionRef}>
            <div className="section-header works-animate">
                <h2 className="section-title">Selected<br />Work</h2>
                <div className="section-meta">
                    <span>01</span>
                    <span>Index</span>
                    <span>Recent Projects focusing on Visual Architecture and Applied Artificial Intelligence.</span>
                </div>
            </div>

            <div className="staggered-grid">
                {/* Row 1: Two unequal columns -> id 1 (large left), id 3 (small right) */}
                <div className="grid-row row-1">
                    <div className="work-card large works-animate">
                        <div className="img-wrapper">
                            <img src={works[0].image} alt={works[0].title} />
                        </div>
                        <div className="work-caption">
                            <h4>{works[0].title}</h4>
                            <p>{works[0].client} &mdash; {works[0].desc}</p>
                        </div>
                    </div>
                    <div className="work-card small align-right works-animate delay-1">
                        <div className="img-wrapper bg-green">
                            <img src={works[1].image} alt={works[1].title} />
                        </div>
                        <div className="work-caption">
                            <h4>{works[1].title}</h4>
                            <p>{works[1].client} &mdash; {works[1].desc}</p>
                        </div>
                    </div>
                </div>

                {/* Row 2: Full width -> id 2 */}
                <div className="grid-row row-2">
                    <div className="work-card full works-animate">
                        <div className="img-wrapper bg-black">
                            <img src={works[2].image} alt={works[2].title} />
                        </div>
                        <div className="work-caption center">
                            <h4>{works[2].title}</h4>
                            <p>{works[2].client} &mdash; {works[2].desc}</p>
                        </div>
                    </div>
                </div>

                {/* Row 3: Two cols, organic shape vs square -> id 4, id 5 mockup */}
                <div className="grid-row row-3">
                    <div className="work-card square works-animate">
                        <div className="img-wrapper">
                            <img src={works[3].image} alt={works[3].title} />
                        </div>
                        <div className="work-caption">
                            <h4>{works[3].title}</h4>
                            <p>{works[3].client} &mdash; {works[3].desc}</p>
                        </div>
                    </div>
                    <div className="work-card graphic works-animate delay-1">
                        <div className="img-wrapper shape-bg">
                            <img src="/assets/workflow_bg_1772975521039.png" alt="Graphic Element" className="graphic-element" />
                        </div>
                        <div className="work-caption align-right">
                            <h4>Node Structure</h4>
                            <p>Pipeline &mdash; Backend</p>
                        </div>
                    </div>
                </div>

                {/* Row 4: Single Portrait Centered -> id 5 */}
                <div className="grid-row row-4">
                    <div className="work-card portrait works-animate">
                        <div className="img-wrapper bg-grey">
                            <img src={works[4].image} alt={works[4].title} />
                        </div>
                        <div className="work-caption center">
                            <h4>{works[4].title}</h4>
                            <p>{works[4].client} &mdash; {works[4].desc}</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SelectedWorks;
