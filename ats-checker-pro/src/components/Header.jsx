import React from 'react';
import { DocumentTextIcon } from '@heroicons/react/24/solid';
import styles from './Header.module.css';

const Header = () => (
  <header className={styles.header}>
    <div className={`${styles.content} container`}>
      <DocumentTextIcon className={styles.logoIcon} />
      <h1 className={styles.title}>ATS-Checker Pro</h1>
    </div>
  </header>
);

export default Header;