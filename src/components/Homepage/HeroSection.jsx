import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section
      className="hero-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
        height: '60vh',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        textAlign: 'center',
      }}
    >
      <Image
        src="/images/hero.jpg"
        alt="Hero Banner"
        layout="fill"
        objectFit="cover"
        quality={80}
        priority
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.4)',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '0 1rem',
        }}
      >
        <h1
          style={{
            fontSize: '2.5rem',
            marginBottom: '0.5rem',
          }}
        >
          Discover Your Style
        </h1>
        <p
          style={{
            fontSize: '1.2rem',
            marginBottom: '1.5rem',
          }}
        >
          Shop the latest trends in fashion and accessories.
        </p>
        <Link href="/shop">
          <a
            style={{
              padding: '0.75rem 1.5rem',
              background: '#ff5a5f',
              color: '#fff',
              borderRadius: '4px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Shop Now
          </a>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
