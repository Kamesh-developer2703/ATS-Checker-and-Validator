const KEY_SECTION_HEADINGS = [
  'profile', 'summary', 'objective', 'experience', 'employment history', 'work history',
  'education', 'skills', 'technical skills', 'projects', 'certifications', 'awards'
];

const ACTION_VERBS = [
  'developed', 'managed', 'led', 'created', 'implemented', 'designed', 'analyzed',
  'negotiated', 'streamlined', 'optimized', 'achieved', 'launched', 'improved'
];

export const evaluateAtsFriendliness = (text, fileType) => {
  const results = [];
  let score = 0;
  const lowerCaseText = text.toLowerCase();

  // 1. File Type Check
  if (fileType === 'application/pdf' || fileType.includes('word')) {
    results.push({ check: 'File Format', pass: true, message: 'PDF or DOCX format is great for ATS.' });
    score += 20;
  } else {
    results.push({ check: 'File Format', pass: false, message: 'Unsupported format. Use PDF or DOCX.' });
  }

  // 2. Contact Information Check
  const hasEmail = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text);
  const hasPhone = /(\+?\d{1,2}[\s-]?)?KATEX_INLINE_OPEN?\d{3}KATEX_INLINE_CLOSE?[\s.-]?\d{3}[\s.-]?\d{4}/.test(text);
  if (hasEmail && hasPhone) {
    results.push({ check: 'Contact Information', pass: true, message: 'Contact info is easily parsable.' });
    score += 20;
  } else {
    results.push({ check: 'Contact Information', pass: false, message: 'Could not reliably find email or phone number. Ensure they are clearly listed.' });
  }

  // 3. Standard Section Headings Check
  const foundHeadings = KEY_SECTION_HEADINGS.filter(heading => lowerCaseText.includes(heading));
  if (foundHeadings.length >= 3) { // e.g., Experience, Education, Skills
    results.push({ check: 'Standard Headings', pass: true, message: `Found standard headings like: ${foundHeadings.slice(0, 3).join(', ')}.` });
    score += 25;
  } else {
    results.push({ check: 'Standard Headings', pass: false, message: 'Use standard headings like "Experience", "Education", and "Skills" for better parsing.' });
  }

  // 4. Action Verbs Check
  const foundVerbs = ACTION_VERBS.filter(verb => lowerCaseText.includes(verb));
  if (foundVerbs.length >= 3) {
    results.push({ check: 'Action Verbs', pass: true, message: `Resume includes strong action verbs like: ${foundVerbs.slice(0, 3).join(', ')}.` });
    score += 20;
  } else {
    results.push({ check: 'Action Verbs', pass: false, message: 'Include more action verbs (e.g., "Managed", "Developed") to describe your achievements.' });
  }

  // 5. Graphics & Columns Heuristic
  const charCount = text.length;
  const nonAlphanumericCount = text.replace(/[\w\s]/g, '').length;
  if ((nonAlphanumericCount / charCount) < 0.05) { // less than 5% special chars
      results.push({ check: 'Formatting', pass: true, message: 'Resume appears to have a clean, single-column format.' });
      score += 15;
  } else {
      results.push({ check: 'Formatting', pass: false, message: 'Resume may contain complex formatting, columns, or graphics that can confuse an ATS. A simple text format is safer.' });
  }
  
  return { score: Math.min(score, 100), results }; // Cap score at 100
};