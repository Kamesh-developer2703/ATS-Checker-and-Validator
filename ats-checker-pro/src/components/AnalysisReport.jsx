import React from 'react';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import styles from './AnalysisReport.module.css';

const AnalysisReport = ({ analysis, onGenerate }) => {
  const { score, results } = analysis;

  const getScoreColor = () => {
    if (score >= 80) return 'var(--success-color)';
    if (score >= 50) return '#f59e0b'; /* Amber-500 */
    return 'var(--error-color)';
  };

  return (
    <motion.div /* ... framer-motion props ... */ className={styles.reportWrapper}>
      <h2 className={styles.title}>Analysis Report</h2>
      <div className={styles.scoreSection}>
        <p className={styles.scoreLabel}>Your ATS Friendliness Score:</p>
        <p className={styles.scoreValue} style={{ color: getScoreColor() }}>
          {score}/100
        </p>
      </div>

      <div className={styles.resultsList}>
        {results.map((result, index) => (
          <motion.div /* ... framer-motion props ... */ key={index} className={styles.resultItem}>
            {result.pass ? (
              <CheckCircleIcon className={`${styles.resultIcon} ${styles.iconPass}`} />
            ) : (
              <XCircleIcon className={`${styles.resultIcon} ${styles.iconFail}`} />
            )}
            <div>
              <h3 className={styles.resultCheckName}>{result.check}</h3>
              <p className={styles.resultMessage}>{result.message}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      {score < 80 && (
        <div className={styles.ctaBox}>
          <h3 className={styles.ctaTitle}>Your resume could be improved!</h3>
          <p className={styles.ctaText}>
            An ATS-friendly resume can significantly increase your chances of landing an interview.
          </p>
          <button onClick={onGenerate} className={styles.ctaButton}>
            Generate ATS-Friendly PDF
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default AnalysisReport;