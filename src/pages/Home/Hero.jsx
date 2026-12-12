import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT_EXPO } from '../../utils/motion';
import heroVideoMp4 from '../../assets/videos/hero-video.mp4';
import heroVideoWebm from '../../assets/videos/hero-video.webm';
import heroPosterWebp from '../../assets/images/hero-poster.webp';
import heroPosterJpg from '../../assets/images/hero-poster.jpg';
import './Hero.css';

export default function Hero() {
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const handlePlaying = () => {
      setIsVideoPlaying(true);
    };

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsVideoPlaying(true);
          })
          .catch(() => {
            // Autoplay restricted (e.g. mobile battery saver).
            // Graceful degradation: pristine poster remains visible.
            setIsVideoPlaying(false);
          });
      }
    };

    video.addEventListener('playing', handlePlaying);

    if (video.readyState >= 2) {
      attemptPlay();
    } else {
      video.addEventListener('loadeddata', attemptPlay, { once: true });
      video.addEventListener('canplay', attemptPlay, { once: true });
    }

    return () => {
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('loadeddata', attemptPlay);
      video.removeEventListener('canplay', attemptPlay);
    };
  }, []);

  return (
    <section className="hero-cinematic" aria-labelledby="hero-title">
      <div className="hero-cinematic__canvas" aria-hidden="true">
        <video
          ref={videoRef}
          className={`hero-cinematic__video ${isVideoPlaying ? 'hero-cinematic__video--playing' : ''}`}
          poster={heroPosterWebp}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={heroVideoWebm} type="video/webm" />
          <source src={heroVideoMp4} type="video/mp4" />
          <img src={heroPosterJpg} alt="" width="1920" height="1080" className="hero-cinematic__poster-fallback" />
        </video>
        <div className="hero-cinematic__overlay" />
      </div>
      
      <div className="container hero-cinematic__container">
        <div className="hero-cinematic__content">
          <motion.h1
            id="hero-title"
            className="hero-cinematic__headline hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT_EXPO }}
          >
            <span className="hero-headline-line">Intelligent Earth-Pit</span>
            <span className="hero-headline-line">
              Monitoring System <span className="hero-headline-highlight">(I-ES)</span>
            </span>
          </motion.h1>
          <motion.p
            className="hero-cinematic__description"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.09, duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT_EXPO }}
          >
            Monitor earth pit resistance, current and voltage in real time to identify potential faults early and improve electrical safety.
          </motion.p>
          <motion.div
            className="hero-cinematic__actions"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.17, duration: reduceMotion ? 0 : 0.42, ease: EASE_OUT_EXPO }}
          >
            <Link to="/product" className="btn btn--primary hero-cinematic__btn-primary">
              Know More <span aria-hidden="true">→</span>
            </Link>
            <Link to="/contact" className="btn btn--secondary hero-cinematic__btn-secondary">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </div>
      
      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll to explore</span>
        <i />
      </div>
    </section>
  );
}
