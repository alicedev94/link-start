export const up = async (db: Deno.Kv) => {
  await db.enqueue(
    { type: "create_table", name: "users" },
    { delay: 0 },
  );
};

export const down = async (db: Deno.Kv) => {
  await db.enqueue(
    { type: "drop_table", name: "users" },
    { delay: 0 },
  );
};
