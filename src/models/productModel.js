let db;

async function initDb(database) {
  db = database;
}

async function getAll(query) {
  const { name, trade, model, year, price, specifications, thumb, quantity } =
    query;
  const conditions = [];
  const params = [];

  if (name) {
    conditions.push("name LIKE ?");
    params.push(`%${name}%`);
  }
  if (trade) {
    conditions.push("trade LIKE ?");
    params.push(`%${trade}%`);
  }
  if (model) {
    conditions.push("model LIKE ?");
    params.push(`%${model}%`);
  }
  if (year) {
    conditions.push("year = ?");
    params.push(year);
  }
  if (price) {
    conditions.push("price = ?");
    params.push(price);
  }
  if (specifications) {
    conditions.push("specifications LIKE ?");
    params.push(`%${specifications}%`);
  }
  if (thumb) {
    conditions.push("thumb LIKE ?");
    params.push(`%${thumb}%`);
  }
  if (quantity) {
    conditions.push("quantity = ?");
    params.push(quantity);
  }

  const queryStr = `SELECT * FROM products ${
    conditions.length ? "WHERE " + conditions.join(" AND ") : ""
  }`;

  const products = await db.all(queryStr, params);
  return products;
}

async function getById(id) {
  const product = await db.get("SELECT * FROM products WHERE id = ?", id);
  return product;
}

async function create(product) {
  const { name, trade, model, year, price, specifications, thumb, quantity } =
    product;
  const result = await db.run(
    "INSERT INTO products (name, trade, model, year, price, specifications, thumb, quantity) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [name, trade, model, year, price, specifications, thumb, quantity]
  );
  return { id: result.lastID, ...product };
}

async function update(id, product) {
  const existing = await db.get("SELECT * FROM products WHERE id = ?", id);
  if (!existing) throw new Error("Produto não encontrado");

  const updated = {
    name: product.name ?? existing.name,
    trade: product.trade ?? existing.trade,
    model: product.model ?? existing.model,
    year: product.year ?? existing.year,
    price: product.price ?? existing.price,
    specifications:
      product.specifications !== undefined
        ? typeof product.specifications === "string"
          ? product.specifications
          : JSON.stringify(product.specifications)
        : existing.specifications,
    thumb: product.thumb ?? existing.thumb,
    quantity: product.quantity ?? existing.quantity,
  };

  await db.run(
    "UPDATE products SET name = ?, trade = ?, model = ?, year = ?, price = ?, specifications = ?, thumb = ?, quantity = ? WHERE id = ?",
    [
      updated.name,
      updated.trade,
      updated.model,
      updated.year,
      updated.price,
      updated.specifications,
      updated.thumb,
      updated.quantity,
      id,
    ]
  );

  return { id, ...updated };
}

async function remove(id) {
  await db.run("DELETE FROM products WHERE id = ?", id);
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
