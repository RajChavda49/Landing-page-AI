import Link from 'next/link';

export default function NewHeader() {
  return (
    <header className="header">
      <div className="brand">Raj chavda the developer</div>
      <nav className="nav">
        <Link href="/"><a>Home</a></Link>
        <Link href="/shop"><a>Shop</a></Link>
        <Link href="/about"><a>About</a></Link>
        <Link href="/contact"><a>Contact</a></Link>
      </nav>
      <style jsx>{`
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: #fff;
          border-bottom: 1px solid #eaeaea;
        }
        .brand {
          font-size: 1.5rem;
          font-weight: bold;
          color: #333;
        }
        .nav a {
          margin-left: 1.5rem;
          color: #333;
          text-decoration: none;
          font-weight: 500;
        }
        .nav a:hover {
          color: #0070f3;
        }
        @media (max-width: 600px) {
          .nav a {
            margin-left: 1rem;
          }
        }
      `}</style>
    </header>
  );
}
