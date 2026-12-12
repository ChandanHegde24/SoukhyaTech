import React from 'react';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import ProductHero from './ProductHero';
import ProductShowcase from './ProductShowcase';
import SoukhyaVisionSection from './SoukhyaVisionSection';
import CTA from '../../components/common/CTA';
import './Product.css';

export default function Product() {
  useDocumentTitle('Product');

  return (
    <div className="product-page">
      {/* 1. Product Page Introduction */}
      <ProductHero />

      {/* 2. Product 01: Intelligent Earth-Pit Monitoring System (I-ES) */}
      <ProductShowcase />

      {/* 3. Product 02: Soukhya Vision — AI-Based Video Intelligence Platform */}
      <SoukhyaVisionSection />

      {/* 4. Page-Level Call to Action */}
      <CTA
        eyebrow="Have any questions?"
        heading="Securing Assets, Protecting People, Driving Efficiency..."
        description="Contact our experts at +91 97317 47999 or sales@soukhyatech.com to deploy I-ES or Soukhya Vision across your operations."
        primaryLabel="Contact a Soukhya Expert"
        primaryTo="/contact"
        secondaryLabel="Explore Our Solutions"
        secondaryTo="/solutions"
      />
    </div>
  );
}
