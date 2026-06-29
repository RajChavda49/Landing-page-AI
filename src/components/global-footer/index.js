// src/components/global-footer/index.js
import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  background-color: #333;
  color: white;
`;

const BrandName = styled.h2`
  font-size: 1.5rem;
  margin: 0;
`;

const Copyright = styled.span`
  font-size: 0.8rem;
  margin-left: 1rem;
`;

const GlobalFooter = () => {
  return (
    <FooterContainer>
      <BrandName>Raj chavda</BrandName>
      <Copyright>&copy; 2026 Raj chavda the developer</Copyright>
    </FooterContainer>
  );
};

export default GlobalFooter;
