import './ProductTable.css';

function ProductTable({ products }) {
  if (products.length === 0) {
    return <div className="product-table-empty">No products found.</div>;
  }

  return (
    <div className="product-table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Supplier</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isLowStock = product.quantity <= product.minimum_stock;
            return (
              <tr key={product.product_id}>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{product.supplier}</td>
                <td>₹{product.price}</td>
                <td>{product.quantity} {product.unit}</td>
                <td>
                  <span className={`status-badge ${isLowStock ? 'status-low' : 'status-ok'}`}>
                    {isLowStock ? 'Low Stock' : 'In Stock'}
                  </span>
                </td>
                <td>
                  <button className="action-btn action-edit">Edit</button>
                  <button className="action-btn action-delete">Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;