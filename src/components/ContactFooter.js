import React from 'react';

const Footer = () => (
  <footer style={{
    background: '#000',
    color: '#b0b0b0',
    textAlign: 'center',
    padding: '3rem 1rem',
    borderTop: '1px solid #D4A017'
  }}>
    <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h3 style={{ color: '#D4A017', marginBottom: '1rem' }}>LOSANTA</h3>
      <p style={{ margin: '0.5rem 0' }}>🕷️ Dark Spider-Man Portfolio</p>
      
      {/* Social Links */}
      <div style={{ margin: '1rem 0', display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
        <a href="https://github.com/darrellosanta" target="_blank" rel="noopener noreferrer" 
           style={{ color: '#D4A017', textDecoration: 'none', fontWeight: '600' }}>
          GitHub 🐙
        </a>
        <a href="https://www.linkedin.com/in/darrel-losanta-6335392ab/" target="_blank" rel="noopener noreferrer" 
           style={{ color: '#D4A017', textDecoration: 'none', fontWeight: '600' }}>
          LinkedIn 🔗
        </a>
        <a href="https://www.instagram.com/papi_darrel/" target="_blank" rel="noopener noreferrer" 
           style={{ color: '#D4A017', textDecoration: 'none', fontWeight: '600' }}>
          Instagram 📸
        </a>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          marginTop: '1rem',
          padding: '0.5rem 1rem',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: '#D4A017',
          color: '#000',
          fontWeight: '600',
          cursor: 'pointer',
        }}
      >
        Back to Top ⬆️
      </button>

      {/* Quote / Current Year */}
      <p style={{ marginTop: '1rem', fontStyle: 'italic', color: '#888' }}>
        “With great power comes great responsibility.” 🕷️
      </p>
      <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#888' }}>
        &copy; {new Date().getFullYear()} LOSANTA. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default ContactFooter;