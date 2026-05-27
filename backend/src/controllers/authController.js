const pool = require("../config/db");

const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    const result = await pool.query(
      `SELECT * FROM users 
             WHERE username = $1 
             AND password = $2`,

      [username, password],
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const user = result.rows[0];
    delete user.password;
    res.json({
      success: true,
      message: "Login successful",
      role: user.role,
      user: user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  loginUser,
};
