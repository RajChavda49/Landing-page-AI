import React from 'react';

const NewFooter = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer style={{backgroundColor:'#f8f8f8', padding:'20px 0', textAlign:'center'}}>
      <div style={{marginBottom:'10px'}}>
        <span style={{fontWeight:'bold', fontSize:'18px'}}>Raj chavda</span>
      </div>
      <div style={{marginBottom:'10px'}}>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{margin:'0 10px'}}>Twitter</a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{margin:'0 10px'}}>Facebook</a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{margin:'0 10px'}}>Instagram</a>
      </div>
      <div style={{fontSize:'12px', color:'#777'}}>
        © {currentYear} Raj chavda. All rights reserved.
      </div>
    </footer>
  );
};

export default NewFooter;
