// db-init.js
import { knex } from "./db.js";

export async function initDb() {
  const exists = await knex.schema.hasTable("Users");
  if (!exists) {
    await knex.schema.createTable("Users", (table) => {
      table.increments("id").primary();
      table.string("name", 100);
      table.integer("age");
    });
    console.log("Users table created!");
  }
}
