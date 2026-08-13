import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleSearchChange(e) {
    setSearchQuery(e.target.value);
  }

  function clearSearch() {
    setSearchQuery("");
  }

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <header className="header">
          <p className="eyebrow">Catalog</p>
          <h1>Product Catalog</h1>
          <p className="subtitle">
            Browse everything in stock, or search to narrow things down.
          </p>
        </header>

       
        <div className="search-bar">
          <div className="search-input-wrap">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                aria-label="Clear search"
                className="clear-btn"
              >
                ×
              </button>
            )}
          </div>
          {!loading && !error && (
            <p className="result-count">
              {filteredProducts.length} of {products.length} products
            </p>
          )}
        </div>

        
        {loading && (
          <div className="status-box">
            <div className="spinner" />
            <p>Loading products...</p>
          </div>
        )}

       
        {!loading && error && (
          <div className="status-box">
            <p className="status-title">Failed to load products.</p>
            <p className="status-subtitle">
              Something went wrong while fetching the catalog. Please try again.
            </p>
          </div>
        )}

       
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="status-box">
            <p className="status-title">No products found.</p>
            <p className="status-subtitle">
              Try a different search term, or clear the search to see everything.
            </p>
          </div>
        )}

       
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="product-list">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                  />
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-title">{product.title}</h3>
                  <span className="product-price">
                    ${product.price?.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
