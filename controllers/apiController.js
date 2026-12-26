const { pool } = require('../db');

const MAX_INT = 2147483647;

// JOIN adds the category name to every item.
const SELECT_ITEMS = `
  SELECT p.id, p.name, p.price::float8 AS price, p.stock, p.category_id,
         c.name AS category_name, p.created_at
  FROM products p
  JOIN categories c ON c.id = p.category_id`;

function parseId(value) {
  const id = Number(value);
  return /^\d+$/.test(value) && id > 0 && id <= MAX_INT ? id : null;
}

// Returns { error } for bad input, otherwise { values } in query parameter order.
function validateItem(body) {
  const { name, price, stock = 0, category_id } = body || {};

  if (typeof name !== 'string' || !name.trim() || name.trim().length > 150) {
    return { error: 'name is required and must be a string up to 150 characters' };
  }
  if (typeof price !== 'number' || !(price >= 0 && price < 100000000)) {
    return { error: 'price is required and must be a number from 0 to 99999999.99' };
  }
  if (!Number.isInteger(stock) || stock < 0 || stock > MAX_INT) {
    return { error: 'stock must be a non-negative integer' };
  }
  if (!Number.isInteger(category_id) || category_id < 1 || category_id > MAX_INT) {
    return { error: 'category_id is required and must be a positive integer' };
  }
  return { values: [name.trim(), price, stock, category_id] };
}

function handleError(res, err) {
  // 23503: foreign key violation, the category does not exist
  if (err.code === '23503') {
    return res.status(400).json({ error: 'Category does not exist' });
  }
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
}

async function findItem(id) {
  const { rows } = await pool.query(`${SELECT_ITEMS} WHERE p.id = $1`, [id]);
  return rows[0];
}

async function getCategories(req, res) {
  try {
    const { rows } = await pool.query('SELECT id, name, description FROM categories ORDER BY id');
    res.status(200).json(rows);
  } catch (err) {
    handleError(res, err);
  }
}

async function getItems(req, res) {
  try {
    const { rows } = await pool.query(`${SELECT_ITEMS} ORDER BY p.id`);
    res.status(200).json(rows);
  } catch (err) {
    handleError(res, err);
  }
}

async function getItem(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid id' });

  try {
    const item = await findItem(id);
    if (!item) return res.status(404).json({ error: 'Product not found' });
    res.status(200).json(item);
  } catch (err) {
    handleError(res, err);
  }
}

async function createItem(req, res) {
  const { error, values } = validateItem(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const { rows } = await pool.query(
      'INSERT INTO products (name, price, stock, category_id) VALUES ($1, $2, $3, $4) RETURNING id',
      values
    );
    res.status(201).json(await findItem(rows[0].id));
  } catch (err) {
    handleError(res, err);
  }
}

async function updateItem(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid id' });

  const { error, values } = validateItem(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const { rowCount } = await pool.query(
      'UPDATE products SET name = $1, price = $2, stock = $3, category_id = $4 WHERE id = $5',
      [...values, id]
    );
    if (rowCount === 0) return res.status(404).json({ error: 'Product not found' });
    res.status(200).json(await findItem(id));
  } catch (err) {
    handleError(res, err);
  }
}

async function deleteItem(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid id' });

  try {
    const { rowCount } = await pool.query('DELETE FROM products WHERE id = $1', [id]);
    if (rowCount === 0) return res.status(404).json({ error: 'Product not found' });
    res.status(200).json({ message: 'Product deleted', id });
  } catch (err) {
    handleError(res, err);
  }
}

module.exports = { getCategories, getItems, getItem, createItem, updateItem, deleteItem };