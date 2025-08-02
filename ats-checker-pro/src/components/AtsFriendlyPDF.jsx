import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

// We have REMOVED the Font.register call completely for now.

// Define styles using one of the built-in fonts: 'Helvetica'
// Other safe, built-in fonts are 'Courier' and 'Times-Roman'.
const styles = StyleSheet.create({
  page: {
    paddingTop: 35,
    paddingBottom: 65,
    paddingHorizontal: 35,
    fontFamily: 'Helvetica', // Using a safe, built-in font
    fontSize: 11,
    lineHeight: 1.4,
    color: '#1a1a1a'
  },
  header: {
    textAlign: 'center',
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold', // Use the bold variant
    textTransform: 'uppercase',
  },
  contactInfo: {
    fontSize: 12,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold', // Use the bold variant
    marginBottom: 5,
    borderBottomWidth: 1.5,
    borderBottomColor: '#1a1a1a',
    paddingBottom: 2,
    textTransform: 'uppercase',
  },
  content: {
    fontSize: 11,
  },
  warning: {
    fontSize: 12,
    color: '#888',
    fontFamily: 'Helvetica-Oblique', // Use the italic variant
    textAlign: 'center',
    marginTop: 20,
  }
});

const AtsFriendlyPDF = ({ resumeText }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>[YOUR NAME]</Text>
        <Text style={styles.contactInfo}>[Your Phone] | [Your Email] | [Your LinkedIn URL]</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Summary</Text>
        <Text style={styles.content}>
          [Write a 2-3 sentence professional summary here, tailored to the job you're applying for.]
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>
        <Text style={styles.content}>
          [List your key technical and soft skills here, e.g., JavaScript, React, Node.js, Project Management, Team Leadership.]
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Experience</Text>
        <Text style={styles.content}>
          [For each role, list: Company Name, Role Title, Dates. Use bullet points starting with action verbs to describe your achievements.]
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Education</Text>
        <Text style={styles.content}>
          [List your degree, university, and graduation date.]
        </Text>
      </View>
      
      <View>
         <Text style={styles.warning}>
          Below is the raw text parsed from your original resume. Copy the relevant parts into the sections above.
        </Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Original Resume Content</Text>
        <Text style={styles.content}>
          {resumeText}
        </Text>
      </View>
    </Page>
  </Document>
);

export default AtsFriendlyPDF;