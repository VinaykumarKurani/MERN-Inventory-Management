const authService = require("../services/auth.service");

exports.login = async (req, res) => {
  try {
    const data = await authService.loginService(req.body);

    if (!data.status) {
      return res.status(401).json({
        status: false,
        message: data.message
      });
    }

    return res.status(200).json({
      status: true,
      message: "Login successful",
      token: data.token,
      user: data.user
    });
  } catch (error) {
    console.error("Login Controller Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

