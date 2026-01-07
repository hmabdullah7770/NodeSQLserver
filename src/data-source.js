import "reflect-metadata";
import { DataSource } from "typeorm";
import { UserSchema } from "./entities/User.js";
import sql from "mssql/msnodesqlv8.js"; // <-- import the driver

export const AppDataSource = new DataSource({
  type: "mssql",
  server: "2BVTLP-171",
  database: "test",
  options: {
    trustedConnection: true, // Windows Auth
    driver: "msnodesqlv8", // specify driver
  },
  entities: [UserSchema],
  synchronize: true, // auto-create tables
  logging: true,
});
