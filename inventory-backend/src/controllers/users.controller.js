const userService = require("../services/users.service.js");

exports.addUser = async (req, res) => {
  try {
    const user = await userService.addUser(req.body);
    res.status(200).json({ status: true, message: "User Added Successfully" });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Failed to user",
      error: error.message,
    });
  }
};
