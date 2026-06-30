import React from 'react';
import NewHeader from '../Common/NewHeader/index2';
import FooterLinks from '../Common/FooterLinks/index';

const HeroSection = () => (
  <section className="hero bg-gray-200 py-12 text-center">
    <h1 className="text-4xl font-bold mb-4">Welcome to Our Store</h1>
    <p className="mb-6">Discover amazing products at unbeatable prices.</p>
    <a href="/shop" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">Shop Now</a>
  </section>
);

const FeaturedCategories = () => (
  <section className="categories py-12">
    <h2 className="text-2xl font-semibold mb-6 text-center">Featured Categories</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {['Electronics', 'Fashion', 'Home & Garden', 'Sports'].map((cat) => (
        <a key={cat} href={`/category/${cat.toLowerCase()}`} className="border rounded p-4 hover:shadow-lg transition">
          <h3 className="text-lg font-medium">{cat}</h3>
        </a>
      ))}
    </div>
  </section>
);

const TrendingProducts = () => {
  const products = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    name: `Product ${i + 1}`,
    price: `$${(i + 1) * 10}`,
    image: `https://via.placeholder.com/200?text=Prod+${i + 1}`,
  }));
  return (
    <section className="trending py-12 bg-gray-100">
      <h2 className="text-2xl font-semibold mb-6 text-center">Trending Products</h2>
      <div className="flex overflow-x-auto space-x-4 px-4">
        {products.map((p) => (
          <div key={p.id} className="min-w-[200px] bg-white rounded shadow p-4 flex-shrink-0">
            <img src={p.image} alt={p.name} className="w-full h-48 object-cover mb-4 rounded" />
            <h3 className="font-medium">{p.name}</h3>
            <p className="text-blue-600">{p.price}</p>
            <a href={`/product/${p.id}`} className="mt-2 inline-block bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
              View
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

const NewsletterSignup = () => (
  <section className="newsletter py-12 text-center">
    <h2 className="text-2xl font-semibold mb-4">Stay Updated</h2>
    <p className="mb-6">Subscribe to our newsletter for the latest deals.</p>
    <form className="flex flex-col sm:flex-row justify-center items-center gap-4">
      <input type="email" placeholder="Your email" className="border rounded px-4 py-2 flex-1" required />
      <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Subscribe
      </button>
    </form>
  </section>
);

const Homepage = () => (
  <>
    <NewHeader />
    <main>
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
      <NewsletterSignup />
    </main>
    <FooterLinks />
  </>
);

export default Homepage;