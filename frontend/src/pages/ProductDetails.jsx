import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productService";
import "./ProductDetails.css"; // Nhớ import CSS

function ProductDetail() {
  const { id } = useParams(); // Lấy ID sản phẩm từ URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Gọi API lấy dữ liệu chi tiết khi load trang
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await getProductById(id);
        setProduct(res.data);
        setError(null);
      } catch (err) {
        setError("Không tìm thấy thông tin chi tiết sản phẩm. Có thể sản phẩm đã bị xóa.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <h3 style={{ textAlign: "center", marginTop: "50px" }}>Đang tải dữ liệu...</h3>;
  if (error) return <h3 style={{ color: "red", textAlign: "center", marginTop: "50px" }}>{error}</h3>;
  if (!product) return null;

  return (
    <div className="detail-wrapper">
      <div className="detail-image">
        {/* Hiển thị ảnh [cite: 1050] */}
        <img src={product.image} alt={product.name} />
      </div>
      
      <div className="detail-info">
        {/* Hiển thị thông tin [cite: 1038-1041] */}
        <h2>{product.name}</h2>
        <p className="detail-text"><strong>Danh mục:</strong> {product.category}</p>
        <p className="detail-price">Giá: ${product.price}</p>
        <p className="detail-text"><strong>Tồn kho:</strong> {product.stock} sản phẩm</p>
        
        <Link to="/" className="btn-back-detail">← Quay lại danh sách</Link>
      </div>
    </div>
  );
}

export default ProductDetail;