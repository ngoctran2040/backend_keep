const jwt = require('jsonwebtoken');
require('dotenv').config();

const auth = (req, res, next) => {
  try {
    // 1. Lấy token từ header (vd: "Bearer <token>")
    const token = req.header('Authorization');
    if (!token) {
      return res.status(401).json({ message: 'Không có token, truy cập bị từ chối' });
    }

    const tokenOnly = token.split(' ')[1]; // Tách lấy phần token
    if (!tokenOnly) {
         return res.status(401).json({ message: 'Token không hợp lệ' });
    }

    // 2. Xác thực token
    const decoded = jwt.verify(tokenOnly, process.env.JWT_SECRET);

    // 3. Gắn thông tin user (từ token) vào request
    // 'decoded' sẽ chứa { id: user._id, email: user.email }
    req.user = decoded; 

    next(); // Cho phép request đi tiếp
  } catch (err) {
    res.status(401).json({ message: 'Token không hợp lệ' });
  }
};

module.exports = auth;