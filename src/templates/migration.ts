export const migrationTemplate = `export const up = async (db: Deno.Kv) => {
  await db.atomic()
    .set(["migrations", "{{migrationId}}"], { 
      id: "{{migrationId}}",
      name: "{{migrationName}}",
      executedAt: new Date().toISOString()
    })
    .commit();

  // Create {{tableName}} table
  // Add your schema here
  // Example:
  // await db.query(\`
  //   CREATE TABLE IF NOT EXISTS {{tableName}} (
  //     id TEXT PRIMARY KEY,
  //     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  //     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  //   )
  // \`);
  
  console.log("Migration {{migrationName}} up");
};

export const down = async (db: Deno.Kv) => {
  await db.atomic()
    .delete(["migrations", "{{migrationId}}"])
    .commit();

  // Drop {{tableName}} table
  // Example:
  // await db.query(\`DROP TABLE IF EXISTS {{tableName}}\`);
  
  console.log("Migration {{migrationName}} down");
};
`;
