const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text, html) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"CRM Admin" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,  // plain fallback
      html,  // 👈 styled version
    };

    await transporter.sendMail(mailOptions);
    console.log("📨 Email sent to", to);
  } catch (err) {
    console.error("❌ Failed to send email:", err);
  }
};

module.exports = sendEmail;
