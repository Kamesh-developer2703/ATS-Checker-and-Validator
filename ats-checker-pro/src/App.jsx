import React, { useState } from 'react';

// Component Imports
import Header from './components/Header';
import Hero from './components/Hero';
import ResumeUpload from './components/ResumeUpload';
import AnalysisReport from './components/AnalysisReport';
import PdfGenerator from './components/PdfGenerator';
import Footer from './components/Footer';
import Loader from './components/Loader';

// Logic Imports
import { parseResume } from './lib/resume-parser';
import { evaluateAtsFriendliness } from './lib/ats-evaluator';

// CSS Module Import
import styles from './App.module.css';

function App() {
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [showGenerator, setShowGenerator] = useState(false);

  // This is the function that will be called when a file is successfully dropped.
  const handleUpload = async (file) => {
    // Log to confirm this function is being called
    console.log('[App.jsx] handleUpload triggered with file:', file);

    // Start the loading process
    setIsLoading(true);
    setError('');
    setAnalysis(null);
    setShowGenerator(false);

    try {
      // 1. Parse the resume to get text
      const text = await parseResume(file);
      console.log('[App.jsx] Resume parsed successfully.');
      setResumeText(text);

      // 2. Evaluate the text
      const results = evaluateAtsFriendliness(text, file.type);
      console.log('[App.jsx] Resume evaluated successfully.');
      setAnalysis(results);

    } catch (err) {
      console.error('[App.jsx] An error occurred during upload:', err);
      setError(err.message || 'An unknown error occurred.');
    } finally {
      // Stop the loading spinner regardless of success or failure
      setIsLoading(false);
    }
  };

  const handleGenerateClick = () => {
    setShowGenerator(true);
  };

  return (
    <div className={styles.appWrapper}>
      <Header />
      <main className={`${styles.mainContent} container`}>
        {!analysis && <Hero />}

        {/* 
          This is the crucial part.
          We pass the `handleUpload` function from this component
          down to the `ResumeUpload` component as a prop called `onUpload`.
        */}
        <ResumeUpload onUpload={handleUpload} isLoading={isLoading} />
        
        {isLoading && (
          <div className={styles.centeredLoader}>
            <Loader />
          </div>
        )}

        {error && (
          <div className={styles.errorBox}>
            <strong>Error:</strong> {error}
          </div>
        )}

        {analysis && !showGenerator && (
          <AnalysisReport 
            analysis={analysis} 
            onGenerate={handleGenerateClick} 
          />
        )}
        
        {showGenerator && <PdfGenerator resumeText={resumeText} />}
      </main>
      <Footer />
    </div>
  );
}

export default App;