import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import AtsFriendlyPDF from './AtsFriendlyPDF';
import Loader from './Loader';
import styles from './PdfGenerator.module.css';

const PdfGenerator = ({ resumeText }) => (
  <div className={styles.generatorWrapper}>
    <h3 className={styles.title}>Your ATS-Friendly Resume is Ready!</h3>
    <PDFDownloadLink
      document={<AtsFriendlyPDF resumeText={resumeText} />}
      fileName="ATS_Friendly_Resume.pdf"
      className={styles.downloadLink}
    >
      {({ loading }) => (loading ? <Loader /> : 'Download PDF')}
    </PDFDownloadLink>
    <p className={styles.note}>
      Note: This is a basic template. For best results, edit the downloaded PDF to replace placeholder text.
    </p>
  </div>
);

export default PdfGenerator;