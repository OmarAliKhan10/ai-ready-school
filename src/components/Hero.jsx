import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Bring AI Into Your School — The Smart Way</h1>
          <p className="hero-subtitle">
            An all-in-one AI platform designed for modern schools to enhance teaching, learning, and operations.
          </p>
          <div className="hero-buttons">
            <a href="#demo" className="btn btn-primary">Book Demo</a>
            <a href="#products" className="btn btn-secondary">Explore Products</a>
          </div>
          <div className="hero-trust">
            ⭐ Trusted by 100+ schools across India
          </div>
        </div>
        <div className="hero-image">
          <img src="/hero-image.png" alt="AI Ready School Dashboard" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
