import { useState } from 'react';
import ProductTable from '../../components/products/ProductTable';
import { mockProducts } from '../../utils/mockProducts';
import './Products.css';

function Products() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = mockProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="products-header">
        <h1 className="page-title">Products</h1>
        <button className="btn-primary">+ Add Product</button>
      </div>

      <div className="products-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <ProductTable products={filteredProducts} />
    </div>
  );
}

export default Products;