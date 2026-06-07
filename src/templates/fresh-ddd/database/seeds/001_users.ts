export const seed = async (db: Deno.Kv) => {
  const users = [
    {
      id: crypto.randomUUID(),
      email: "admin@example.com",
      name: "Admin User",
      role: "admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: crypto.randomUUID(),
      email: "user@example.com",
      name: "Test User",
      role: "user",
      createdAt: new Date().toISOString(),
    },
  ];

  for (const user of users) {
    await db.set(["users", user.id], user);
  }

  console.log("Seeded users:", users.length);
};
