const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

exports.loginService = async (data) => {
  try {
    const { username, password } = data;

    if (!username || !password) {
      return { status: false, message: "Username and password required" };
    }

    const [result] = await pool.query(
      "SELECT * FROM users WHERE username = ? AND is_active = 1",
      [username]
    );

    if (!result || result.length === 0) {
      return { status: false, message: "Invalid credentials" };
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return { status: false, message: "Invalid credentials" };
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    return {
      status: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    };
  } catch (error) {
    console.error("Login Service Error:", error);
    throw error;
  }
};

