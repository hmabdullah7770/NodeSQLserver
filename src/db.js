import knexLib from "knex";
import sql from "mssql/msnodesqlv8.js"; // Load the Windows Auth driver

export const knex = knexLib({
  client: "mssql",
  connection: {
    server: "2BVTLP-171",
    database: "test",
    options: {
      trustedConnection: true,
      driver: "msnodesqlv8",
    },
  },
});
