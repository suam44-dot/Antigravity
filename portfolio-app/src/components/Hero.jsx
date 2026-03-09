import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <header className="hero-section">
            <nav className="top-nav container">
                <div className="nav-logo">D.D.A CREATOR</div>
                <div className="nav-links">
                    <a href="#work">Work</a>
                    <a href="#approach">Approach</a>
                    <a href="#contact">Contact</a>
                </div>
                <div className="nav-status">AVAILABLE '25</div>
            </nav>

            <div className="hero-image-container container animate-reveal">
                <img
                    src="/assets/hero_bg_1772975417075.png"
                    alt="Data-Driven AI Campaign"
                    className="hero-main-img"
                />
                <div className="hero-image-overlay">
                    <h2 className="overlay-text">DATA-DRIVEN<br />AI ©2025</h2>
                    <h2 className="overlay-text bottom">We Generate<br />Revenue.</h2>
                </div>
            </div>

            <div className="container intro-container animate-reveal delay-1">
                <p className="intro-text">
                    <strong>Data-Driven AI Creator</strong> is a specialized design force centered on new ideas and defining experiences, partnering with modern commerce brands to influence conversion. Recent projects include work utilizing Stable Diffusion, ComfyUI, and advanced UI/UX architecture.
                </p>
            </div>
        </header>
    );
};

export default Hero;
