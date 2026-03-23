import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct } from "../services/productService";
import "./Products.css";
function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      const res = await getProducts(searchTerm, selectedCategory);
      setProducts(res.data);
      setError(null);
    } catch (err) {
      setError("Không thể kết nối đến server. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, selectedCategory]);

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      try {
        await deleteProduct(id);
        fetchProducts(); 
      } catch (err) {
        alert("Lỗi khi xóa sản phẩm: " + err.message);
      }
    }
  };

  return (
    <div className="products-container">
      <h2 className="title">Danh sách Sản Phẩm</h2>
      
      
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', alignItems: 'center' }}>
        <input 
          type="text" 
          placeholder="🔍 Tìm kiếm sản phẩm..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '10px', width: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
        />

        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="">Tất cả danh mục</option>
          <option value="Phone">Phone</option>
          <option value="Laptop">Laptop</option>
          <option value="Tablet">Tablet</option>
        </select>

        <Link to="/add" style={{ marginLeft: 'auto' }}>
          <button className="btn-add" style={{ marginBottom: 0 }}>+ Thêm sản phẩm mới</button>
        </Link>
      </div>

      {loading ? (
        <h3>Đang tải dữ liệu...</h3>
      ) : error ? (
        <h3 className="text-error">{error}</h3>
      ) : (
        <table className="products-table">
          <thead>
            <tr>
              <th>Tên</th>
              <th>Danh mục (Category)</th>
              <th>Giá</th>
              <th>Tồn kho (Stock)</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-empty">Không tìm thấy sản phẩm nào phù hợp.</td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                  <td>
                    <Link to={`/product/${product._id}`}>
                      <button className="btn-view">Xem</button>
                    </Link>
                    <Link to={`/edit/${product._id}`}>
                      <button className="btn-edit">Sửa</button>
                    </Link>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(product._id)} 
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Products;