const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Employee = require("../models/Employee");
const sendEmail = require("../utils/sendEmail");

// Generate JWT
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, department: user.department, role: user.role, email: user.email, phone: user.phone },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// Signup 

exports.signupUser = async (req, res) => {
  const { name, email, password, department, role } = req.body;
  console.log("Incoming signup data:", req.body);

  try {
    const existingUser = await Employee.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    if (!department || department.trim() === "") {
      return res.status(400).json({ message: "Department is required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await Employee.create({ name, email, password: hashedPassword, role, department });

    // ✉️ Plain text fallback
    const text = `Hello ${name},\n\nYou have been added to the CRM system.\nLogin Email: ${email}\nPassword: ${password}\n\nPlease login and update your password and mobile number.`;

    // 💅 HTML version
    const html = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="color: #2c3e50;">Welcome to the CRM System, ${name}!</h2>
        <p>You have been successfully added by the Admin.</p>
        <p><strong>Your login credentials:</strong></p>
        <table style="margin: 10px 0;">
          <tr>
            <td><strong>Email:</strong></td>
            <td>${email}</td>
          </tr>
          <tr>
            <td><strong>Password:</strong></td>
            <td>${password}</td>
          </tr>
        </table>
        <p style="margin-top: 20px;">Please login and update your password.</p>
        <p>Regards,<br/>CRM Admin</p>
      </div>
    `;

    await sendEmail(email, "Welcome to CRM System", text, html);

    res.status(201).json({ message: "Employee created and email sent successfully" });
  } catch (err) {
    console.error("❌ Error during signup:", err.message);
    res.status(500).json({ message: "Signup error", error: err.message });
  }
};



exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await Employee.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);
    res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role, phone: user.phone, department: user.department } });
  } catch (err) {
    res.status(500).json({ message: "Login error", error: err.message });
  }
};
