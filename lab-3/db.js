import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('recipes.db');

export const initDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      ingredients TEXT NOT NULL,
      instructions TEXT NOT NULL,
      image TEXT,
      created_at INTEGER DEFAULT (strftime('%s','now'))
    );
  `);
};

export const insertRecipe = ({ name, ingredients, instructions, image }) => {
  const result = db.runSync(
    'INSERT INTO recipes (name, ingredients, instructions, image) VALUES (?, ?, ?, ?)',
    [name, ingredients, instructions, image || null]
  );
  return result.lastInsertRowId;
};

export const getAllRecipes = () => {
  return db.getAllSync('SELECT * FROM recipes ORDER BY created_at DESC');
};

export const getRecipeById = (id) => {
  return db.getFirstSync('SELECT * FROM recipes WHERE id = ?', [id]);
};

export const updateRecipe = ({ id, name, ingredients, instructions, image }) => {
  db.runSync(
    'UPDATE recipes SET name = ?, ingredients = ?, instructions = ?, image = ? WHERE id = ?',
    [name, ingredients, instructions, image || null, id]
  );
};

export const deleteRecipe = (id) => {
  db.runSync('DELETE FROM recipes WHERE id = ?', [id]);
};

export default db;
