import React from 'react';

const FooterLinks = () => {
  const footerStyle = {
    backgroundColor: '#f8f8f8',
    padding: '20px 0',
    fontSize: '14px',
    color: '#333',
  };
  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    maxWidth: '1200px',
    margin: '0 auto',
    justifyContent: 'space-between',
  };
  const columnStyle = {
    flex: '1 1 200px',
    marginBottom: '20px',
  };
  const linkStyle = {
    color: '#555',
    textDecoration: 'none',
  };
  const socialListStyle = {
    listStyle: 'none',
    padding: 0,
    display: 'flex',
    gap: '10px',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={columnStyle}>
          <h4>Company</h4>
          <ul>
            <li><a href="/about" style={linkStyle}>About Us</a></li>
            <li><a href="/careers" style={linkStyle}>Careers</a></li>
            <li><a href="/blog" style={linkStyle}>Blog</a></li>
          </ul>
        </div>
        <div style={columnStyle}>
          <h4>Support</h4>
          <ul>
            <li><a href="/help" style={linkStyle}>Help Center</a></li>
            <li><a href="/returns" style={linkStyle}>Returns</a></li>
            <li><a href="/contact" style={linkStyle}>Contact Us</a></li>
          </ul>
        </div>
        <div style={columnStyle}>
          <h4>Legal</h4>
          <ul>
            <li><a href="/terms" style={linkStyle}>Terms of Service</a></li>
            <li><a href="/privacy" style={linkStyle}>Privacy Policy</a></li>
            <li><a href="/cookies" style={linkStyle}>Cookie Policy</a></li>
          </ul>
        </div>
        <div style={columnStyle}>
          <h4>Follow Us</h4>
          <ul style={socialListStyle}>
            <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>Facebook</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>Twitter</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>Instagram</a></li>
          </ul>
        </div>
      </div>
      <div style={{textAlign:'center', marginTop:'10px'}}>
        <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default FooterLinks;
