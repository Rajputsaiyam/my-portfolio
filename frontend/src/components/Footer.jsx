import React from 'react';
import { CALENDLY_URL } from '../config/booking';

export default function Footer() {
  return (
    <footer>
      <p className="mono">Saiyam Rajput &middot; AI, GenAI &amp; full-stack developer</p>
      <p>
        <a href="https://github.com/Rajputsaiyam" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{' '}
        &middot;{' '}
        <a href="https://www.linkedin.com/in/saiyam-rajput-b415642ba/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>{' '}
        &middot;{' '}
        <a href="https://www.instagram.com/crackitwithsam71/" target="_blank" rel="noopener noreferrer">
          Instagram (@crackitwithsam71)
        </a>{' '}
        &middot; <a href="mailto:saiyamrajput71@gmail.com">saiyamrajput71@gmail.com</a> &middot;{' '}
        <a href="/Aiml_resume.pdf" target="_blank" rel="noopener noreferrer">
          Resume
        </a>{' '}
        &middot;{' '}
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          Book an intro call
        </a>
      </p>
    </footer>
  );
}
