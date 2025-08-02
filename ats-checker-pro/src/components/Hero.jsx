import React from 'react';
import styles from './Hero.module.css';

const Hero = () => (
  <div className={styles.heroSection}>
    <h1 className={styles.title}>
      <span>Is Your Resume</span>
      <span className={styles.highlight}>ATS-Friendly?</span>
    </h1>
    <p className={styles.subtitle}>
      Over 75% of resumes are rejected by an Applicant Tracking System (ATS) before a human ever sees them.
      Upload your resume to see how it scores.
    </p>
  </div>
);

export default Hero;