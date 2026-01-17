const pool = require("../config/db.js");
const bcrypt = require("bcryptjs");

exports.addUser = async (data) => {
    const { username, password, role } = data;
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
        "INSERT INTO users (username, password_hash, role) VALUES (?,?,?)",
        [username, hashedPassword, role]);
    return result;
};
