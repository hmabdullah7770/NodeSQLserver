import sql from "mssql/msnodesqlv8.js"; // <-- note .js

const config = {
  server: "2BVTLP-171",
  database: "test",
  driver: "msnodesqlv8",
  options: {
    trustedConnection: true,
  },
};

let pool = null;

export async function createConnection() {
  try {
    if (pool && pool.connected) {
      console.log("Using existing connection pool");
      return pool;
    }

    pool = new sql.ConnectionPool(config);
    pool.on("error", (err) => console.error("Pool error:", err));

    await pool.connect();
    console.log("Connected to SQL Server via Windows Auth");
    return pool;
  } catch (err) {
    console.error("Connection failed:", err.message);
    throw err;
  }
}

export async function closeConnection() {
  if (pool) {
    await pool.close();
    pool = null;
    console.log("Connection pool closed");
  }
}
