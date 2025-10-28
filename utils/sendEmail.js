const nodemailer = require('nodemailer');
require('dotenv').config(); // Đảm bảo đã load file .env

const sendEmail = async (options) => {
  // 1. Tạo một "người vận chuyển" (transporter) - dịch vụ sẽ gửi mail
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: 587, // Cổng 587 là cổng chuẩn cho SMTP (gửi mail an toàn)
    secure: false, // true cho cổng 465, false cho các cổng khác
    auth: {
      user: process.env.EMAIL_USER, // Email của bạn từ file .env
      pass: process.env.EMAIL_PASS, // Mật khẩu ứng dụng 16 số từ .env
    },
    tls: {
        rejectUnauthorized: false // Bỏ qua lỗi tự chứng thực (self-signed)
    }
  });

  // 2. Định nghĩa các tùy chọn cho email
  const mailOptions = {
    from: `"Admin" <${process.env.EMAIL_USER}>`, // Tên người gửi
    to: options.email, // Email người nhận
    subject: options.subject, // Tiêu đề email
    text: options.message, // Nội dung (dạng chữ)
    // html: "<b>Nội dung HTML</b>" // Bạn cũng có thể gửi HTML
  };

  // 3. Gửi email
  try {
    await transporter.sendMail(mailOptions);
    console.log('Email đã được gửi thành công!');
  } catch (error) {
    console.error('Lỗi khi gửi email:', error);
  }
};

module.exports = sendEmail;

