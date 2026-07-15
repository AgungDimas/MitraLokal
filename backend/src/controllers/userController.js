const db = require('../config/db');

const getUserById = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT id, username, email, role FROM users WHERE id = ?", [req.params.id]);
        if (rows.length > 0) {
            res.json({ success: true, user: rows[0] });
        } else {
            res.status(404).json({ success: false, message: "User not found" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { getUserById };