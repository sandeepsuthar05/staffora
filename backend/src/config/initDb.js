const fs = require("fs");
const path = require("path");

const pool = require("./db");

const initDatabase = async () => {
  try {
    const sqlPath = path.join(__dirname, "../../../database/schema.sql");

    const sql = fs.readFileSync(sqlPath).toString();

    await pool.query(sql);

    console.log("Database tables created");
  } catch (error) {
    console.log("Database Init Error");
    console.log(error);
  }
};

module.exports = initDatabase;
