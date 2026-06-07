import { ensureDirSync } from "$std/fs/mod.ts";

const DB_DIR = "./database";
const DB_PATH = `${DB_DIR}/app.db`;

async function initDb() {
  ensureDirSync(DB_DIR);
  
  console.log(`Base de datos inicializada en: ${DB_PATH}`);
}

initDb();
