import express from "express";
import { createConnection } from "./db/connection.js";

const app = express();
const PORT = 3000;

app.use(express.json());

/**
 * Create Users table
 */
app.get("/api/create-users-table", async (req, res) => {
  try {
    const pool = await createConnection();

    await pool.request().query(`
      IF NOT EXISTS (
        SELECT * FROM sys.tables WHERE name = 'Users'
      )
      BEGIN
        CREATE TABLE Users (
          id INT IDENTITY(1,1) PRIMARY KEY,
          name NVARCHAR(100) NOT NULL,
          age INT NOT NULL
        )
      END
    `);

    res.json({
      success: true,
      message: "Users table created (or already exists)",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get("/api/create-cars-table", async (req, res) => {
  try {
    const pool = await createConnection();

    await pool.request().query(`
      IF NOT EXISTS (
        SELECT * FROM sys.tables WHERE name = 'Cars'
      )
      BEGIN
        CREATE TABLE Cars (
          id INT IDENTITY(1,1) PRIMARY KEY,
          brand NVARCHAR(100) NOT NULL,
          model NVARCHAR(100) NOT NULL,
          year INT NOT NULL
        )
      END
    `);

    res.json({
      success: true,
      message: "Cars table created (or already exists)",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// import express from "express";
// import { createConnection } from "./db/connection.js";

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(express.json());

// // Test database connection
// app.get("/api/test-connection", async (req, res) => {
//   try {
//     const pool = await createConnection();
//     const result = await pool.request().query("SELECT @@VERSION AS Version");
//     console.log("DB successful");
//     res.json({
//       success: true,
//       message: "Database connection successful",
//       data: result.recordset,
//     });
//   } catch (err) {
//     console.log("DB fails");
//     res.status(500).json({
//       success: false,
//       message: "Database connection failed",
//       error: err.message,
//     });
//   }
// });

// // Health check
// app.get("/api/health", (req, res) => {
//   res.json({ status: "Server is running" });
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });
