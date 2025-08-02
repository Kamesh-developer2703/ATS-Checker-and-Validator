import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { ArrowUpTrayIcon } from '@heroicons/react/24/outline';
import styles from './ResumeUpload.module.css';

// The component receives props, including `onUpload` from its parent (App.jsx)
const ResumeUpload = ({ onUpload, isLoading }) => {
  
  // `useCallback` ensures this function doesn't get recreated on every render
  const onDrop = useCallback((acceptedFiles) => {
    // Log to confirm files were dropped and received here
    console.log('[ResumeUpload.jsx] Files dropped:', acceptedFiles);

    // We only proceed if at least one file was accepted
    if (acceptedFiles.length > 0) {
      // Call the `onUpload` function that was passed from App.jsx
      // and give it the first file.
      onUpload(acceptedFiles[0]);
    }
  }, [onUpload]); // `onUpload` is a dependency

  // Configure react-dropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, // Use the onDrop function we just defined
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    disabled: isLoading, // Disable the dropzone while loading
  });

  // Dynamically set the CSS class for visual feedback
  const dropzoneClasses = `${styles.dropzone} ${isDragActive ? styles.active : ''}`;

  return (
    // The `getRootProps` provides necessary event handlers (onClick, onDrop, etc.)
    <div {...getRootProps()} className={dropzoneClasses}>
      {/* The `getInputProps` connects the hidden file input */}
      <input {...getInputProps()} />
      
      <div>
        <ArrowUpTrayIcon className={styles.uploadIcon} />
        <p className={styles.promptText}>
          {isDragActive ? 'Drop the file here ...' : 'Drag & drop your resume here, or click to select'}
        </p>
        <p className={styles.fileInfo}>PDF or DOCX up to 10MB</p>

        {/* Show a loading message if the `isLoading` prop is true */}
        {isLoading && <p className={styles.loadingText}>Analyzing...</p>}
      </div>
    </div>
  );
};

export default ResumeUpload;