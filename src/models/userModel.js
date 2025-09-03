let db;

async function initDb(database) {
  db = database;
}

async function getAll() {
  const users = await db.all("SELECT * FROM users");
  return users;
}

async function getById(id) {
  const user = await db.get("SELECT * FROM users WHERE id = ?", id);
  return user;
}

async function create(user) {
  const { name, password, user_type } = user;
  const result = await db.run(
    "INSERT INTO users (name, password, user_type) VALUES (?, ?, ?)",
    [name, password, user_type]
  );
  return { id: result.lastID, ...user };
}

async function update(id, user) {
  const existing = await db.get("SELECT * FROM users WHERE id = ?", id);
  if (!existing) throw new Error("Usuário não encontrado");

  const updated = {
    name: user.name ?? existing.name,
    password: user.password ?? existing.password,
    user_type: user.user_type ?? existing.user_type,
  };

  await db.run(
    "UPDATE users SET name = ?, password = ?, user_type = ? WHERE id = ?",
    [updated.name, updated.password, updated.user_type, id]
  );

  return { id, ...updated };
}

async function remove(id) {
  await db.run("DELETE FROM users WHERE id = ?", id);
  return { id };
}

module.exports = {
  initDb,
  getAll,
  getById,
  create,
  update,
  remove,
};
