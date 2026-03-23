import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { createProduct, getProductById, updateProduct } from "../services/productService";
import "./ProductForms.css"; // Đừng quên import CSS nhé!

function ProductForm() {
  const { id } = useParams(); // Lấy ID từ trên URL (nếu có)
  const navigate = useNavigate();
  const isEditMode = Boolean(id); // Nếu có ID thì là chế độ Sửa, không thì là Thêm mới

  // Khởi tạo state cho form 
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    stock: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Nếu là chế độ Sửa, gọi API để lấy dữ liệu cũ đắp vào form
  useEffect(() => {
    if (isEditMode) {
      const fetchProduct = async () => {
        try {
          const res = await getProductById(id);
          setForm(res.data);
        } catch (err) {
          setError("Không tìm thấy thông tin sản phẩm cần sửa.");
        }
      };
      fetchProduct();
    }
  }, [id, isEditMode]);

  // Hàm xử lý khi gõ vào các ô input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Hàm xử lý khi bấm nút Lưu
  const handleSubmit = async (e) => {
    e.preventDefault(); // Chặn hành vi load lại trang mặc định của form
    setLoading(true);
    setError(null);

    try {
      // Đảm bảo price và stock được gửi lên dưới dạng số
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      };

      if (isEditMode) {
        await updateProduct(id, payload); // [cite: 1056-1057]
        alert("Cập nhật thành công!");
      } else {
        await createProduct(payload); // [cite: 1045]
        alert("Thêm sản phẩm thành công!");
      }
      
      navigate("/"); // Lưu xong thì đá người dùng về lại trang chủ
    } catch (err) {
      // Bắt lỗi từ Backend trả về (như lỗi thiếu trường, giá âm...)
      setError(err.response?.data?.message || "Có lỗi xảy ra khi lưu dữ liệu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">{isEditMode ? "Cập Nhật Sản Phẩm" : "Thêm Sản Phẩm Mới"}</h2>
      
      {/* Hiển thị lỗi nếu có */}
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Tên sản phẩm:</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Danh mục (Category):</label>
          <input type="text" name="category" value={form.category} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Giá (Price):</label>
          <input type="number" name="price" value={form.price} onChange={handleChange} min="0.1" step="0.1" required />
        </div>

        <div className="form-group">
          <label>Link ảnh (Image URL):</label>
          <input type="text" name="image" value={form.image} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Tồn kho (Stock):</label>
          <input type="number" name="stock" value={form.stock} onChange={handleChange} min="0" required />
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Đang xử lý..." : "Lưu Thông Tin"}
        </button>
      </form>

      <Link to="/" className="btn-back">← Quay lại danh sách</Link>
    </div>
  );
}

export default ProductForm;