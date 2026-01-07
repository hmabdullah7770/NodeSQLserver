const express = require("express");
const router = express.Router();
const { createConnection } = require("../db/connection");

// Example: Get all users
router.get("/users", async (req, res) => {
  try {
    const pool = await createConnection();
    const result = await pool.request().query("SELECT * FROM Users"); // Replace with your table name
    res.json({
      success: true,
      data: result.recordset,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

// Example: Get user by ID
router.get("/users/:id", async (req, res) => {
  try {
    const pool = await createConnection();
    const result = await pool
      .request()
      .input("id", parseInt(req.params.id))
      .query("SELECT * FROM Users WHERE Id = @id");

    res.json({
      success: true,
      data: result.recordset[0] || null,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

// Example: Create user
router.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;
    const pool = await createConnection();

    const result = await pool
      .request()
      .input("name", name)
      .input("email", email)
      .query("INSERT INTO Users (Name, Email) VALUES (@name, @email)");

    res.json({
      success: true,
      message: "User created successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

module.exports = router;
