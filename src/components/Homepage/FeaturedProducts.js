import React from 'react';

const featuredProducts = [
  { id: 1, title: 'Product One', price: '$29.99', image: 'https://via.placeholder.com/300x200?text=Product+1' },
  { id: 2, title: 'Product Two', price: '$39.99', image: 'https://via.placeholder.com/300x200?text=Product+2' },
  { id: 3, title: 'Product Three', price: '$49.99', image: 'https://via.placeholder.com/300x200?text=Product+3' },
  { id: 4, title: 'Product Four', price: '$59.99', image: 'https://via.placeholder.com/300x200?text=Product+4' },
  { id: 5, title: 'Product Five', price: '$69.99', image: 'https://via.placeholder.com/300x200?text=Product+5' },
  { id: 6, title: 'Product Six', price: '$79.99', image: 'https://via.placeholder.com/300x200?text=Product+6' },
];

const FeaturedProducts = () => {
  return (
    <section aria-labelledby="featured-products-title" style={sectionStyle}>
      <h2 id="featured-products-title" style={titleStyle}>Featured Products</h2>
      <div style={gridStyle}>
        {featuredProducts.map(product => (
          <div key={product.id} style={cardStyle}>
            <img src={product.image} alt={product.title} style={imageStyle} />
            <h3 style={productTitleStyle}>{product.title}</h3>
            <p style={priceStyle}>{product.price}</p>
            <button style={buttonStyle}>View Details</button>
          </div>
        ))}
      </div>
    </section>
  );
};

const sectionStyle = {
  padding: '2rem 1rem',
  maxWidth: '1200px',
  margin: '0 auto',
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '1.5rem',
  fontSize: '2rem',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '1.5rem',
};

const cardStyle = {
  border: '1px solid #eaeaea',
  borderRadius: '8px',
  padding: '1rem',
  textAlign: 'center',
  backgroundColor: '#fff',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
};

const imageStyle = {
  width: '100%',
  height: 'auto',
  borderRadius: '4px',
  marginBottom: '0.75rem',
};

const productTitleStyle = {
  fontSize: '1.1rem',
  margin: '0.5rem 0',
};

const priceStyle = {
  color: '#555',
  marginBottom: '0.75rem',
};

const buttonStyle = {
  padding: '0.5rem 1rem',
  backgroundColor: '#0070f3',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

export default FeaturedProducts;
