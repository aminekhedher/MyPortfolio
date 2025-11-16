// components/About/About.js
import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About Me</h2>
            <div className="section-divider"></div>
            <p className="about-description">
              I'm a passionate full-stack developer with over 3 years of experience creating 
              digital solutions that make a difference. My journey in web development started 
              before even my computer science studies, and I've been hooked ever since.
            </p>
            <p className="about-description">
              I specialize in JavaScript ecosystems, particularly React and Node.js, and I'm 
              constantly exploring new technologies to expand my skill set. I believe in writing 
              clean, maintainable code and creating intuitive user experiences.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M2.25 5.25a3 3 0 013-3h13.5a3 3 0 013 3V15a3 3 0 01-3 3h-3v.257c0 .597.237 1.17.659 1.591l.621.622a.75.75 0 01-.53 1.28h-9a.75.75 0 01-.53-1.28l.621-.622a2.25 2.25 0 00.659-1.59V18h-3a3 3 0 01-3-3V5.25zm1.5 0v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="highlight-content">
                  <h4>Frontend Development</h4>
                  <p>Creating responsive and interactive user interfaces with React and modern CSS</p>
                </div>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="highlight-content">
                  <h4>Backend Development</h4>
                  <p>Building robust server-side applications with Node.js, Express, and various databases</p>
                </div>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 6.375c0 2.692-4.03 4.875-9 4.875S3 9.067 3 6.375 7.03 1.5 12 1.5s9 2.183 9 4.875z" />
                    <path d="M12 12.75c2.685 0 5.19-.586 7.078-1.609a8.283 8.283 0 001.897-1.384c.016.121.025.244.025.368C21 12.817 16.97 15 12 15s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.285 8.285 0 001.897 1.384C6.809 12.164 9.315 12.75 12 12.75z" />
                    <path d="M12 16.5c2.685 0 5.19-.586 7.078-1.609a8.282 8.282 0 001.897-1.384c.016.121.025.244.025.368 0 2.692-4.03 4.875-9 4.875s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.284 8.284 0 001.897 1.384C6.809 15.914 9.315 16.5 12 16.5z" />
                    <path d="M12 20.25c2.685 0 5.19-.586 7.078-1.609a8.282 8.282 0 001.897-1.384c.016.121.025.244.025.368 0 2.692-4.03 4.875-9 4.875s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.284 8.284 0 001.897 1.384C6.809 19.664 9.315 20.25 12 20.25z" />
                  </svg>
                </div>
                <div className="highlight-content">
                  <h4>UI/UX Design</h4>
                  <p>Designing user-friendly interfaces with focus on accessibility and user experience</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="image-container">
              <div className="main-image">
                <img src="D:\dev projects\portfolio\src\Nouveau dossier\default-avatar-profile-icon-vector-social-media-user-image-182145777.webp" alt="Profile" />
              </div>
              <div className="floating-shape shape-1"></div>
              <div className="floating-shape shape-2"></div>
              <div className="floating-shape shape-3"></div>
              <div className="experience-badge">
                <span className="years">3+</span>
                <span className="text">Years Experience</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="about-stats">
          <div className="stat-item">
            <div className="stat-number" data-count="50">5</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number" data-count="25">5</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-item">
            <div className="stat-number" data-count="12">2</div>
            <div className="stat-label">Awards Received</div>
          </div>
          <div className="stat-item">
            <div className="stat-number" data-count="99">∞</div>
            <div className="stat-label">Cups of Coffee</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;