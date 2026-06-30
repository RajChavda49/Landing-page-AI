// src/components/global-header/index.js
import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #333;
  color: white;
`;

const BrandName = styled.h1`
  font-size: 1.5rem;
  margin: 0;
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 1rem;
`;

const NavLink = styled.a`
  color: white;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const GlobalHeader = () => {
  return (
    <HeaderContainer>
      <BrandName>Raj chavda the developer</BrandName>
      <NavLinks>
        <NavLink href='#'>Home</NavLink>
        <NavLink href='#'>About</NavLink>
        <NavLink href='#'>Contact</NavLink>
      </NavLinks>
    </HeaderContainer>
  );
};

export default GlobalHeader;
