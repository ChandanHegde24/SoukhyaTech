import React from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';
import Reveal from '../../components/common/Reveal';

export default function ProductHero({
  title = 'Our Products',
  description = 'Explore intelligent technology products from Soukhya Tech, designed to improve safety, visibility and operational efficiency.',
}) {
  const handleJump = (e, targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `#${targetId}`);
    }
  };

  return (
    <section className="product-hero section section--white" aria-labelledby="product-hero-title">
      <div className="product-hero__bg-grid" aria-hidden="true" />
      <div className="product-hero__bg-ambient" aria-hidden="true" />

      <div className="container product-hero__container">
        <div className="product-hero__grid">
          <div className="product-hero__content">
            <Reveal>
              <Breadcrumb currentPage="Product" />

              <h1 id="product-hero-title" className="heading-display product-hero__heading">
                {title}
              </h1>

              <p className="body-large product-hero__desc">
                {description}
              </p>

              <nav className="product-hero__index" aria-label="Product sections">
                <a href="#ies" onClick={(e) => handleJump(e, 'ies')} className="product-hero__index-link">
                  <span>Intelligent Earth-Pit Monitoring System (I-ES)</span>
                </a>
                <span className="product-hero__index-sep" aria-hidden="true">/</span>
                <a href="#soukhya-vision" onClick={(e) => handleJump(e, 'soukhya-vision')} className="product-hero__index-link">
                  <span>Soukhya Vision</span>
                </a>
              </nav>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
