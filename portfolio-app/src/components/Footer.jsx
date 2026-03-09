import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section container" id="contact">
            <div className="divider"></div>

            <div className="footer-top">
                <div className="contact-col">
                    <h4>Get In Touch</h4>
                    <a href="mailto:hello@example.com" className="footer-link">hello@ddacreator.co</a>
                    <a href="mailto:careers@example.com" className="footer-link">careers@ddacreator.co</a>
                </div>

                <div className="address-col">
                    <h4>Studio</h4>
                    <p>
                        123 Innovation Drive<br />
                        Design District<br />
                        Seoul, KR 06000
                    </p>
                </div>

                <div className="social-col">
                    <h4>Social</h4>
                    <a href="#" className="footer-link">Instagram</a>
                    <a href="#" className="footer-link">LinkedIn</a>
                    <a href="#" className="footer-link">Twitter</a>
                </div>
            </div>

            <div className="footer-giant-type">
                <span>D.D.A</span>
            </div>

            <div className="footer-bottom">
                <p>Data-Driven AI Creator © {new Date().getFullYear()}</p>
                <div className="footer-legal">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
