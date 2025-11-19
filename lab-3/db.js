import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('recipes.db');

export const initDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      ingredients TEXT NOT NULL,
      instructions TEXT NOT NULL,
      image TEXT
    );
  `);
};

export const insertRecipe = (name, ingredients, instructions, image) => {
  const result = db.runSync(
    `INSERT INTO recipes (name, ingredients, instructions, image)
     VALUES (?, ?, ?, ?);`,
    [name, ingredients, instructions, image || null]
  );

  return result.lastInsertRowId; 
};

export const getAllRecipes = () => {
  const rows = db.getAllSync(`SELECT * FROM recipes ORDER BY id DESC;`);
  return rows;
};

export const getRecipeById = (id) => {
  const row = db.getFirstSync(`SELECT * FROM recipes WHERE id = ?;`, [id]);
  return row;
};

export const updateRecipe = (id, name, ingredients, instructions, image) => {
  db.runSync(
    `UPDATE recipes
     SET name = ?, ingredients = ?, instructions = ?, image = ?
     WHERE id = ?;`,
    [name, ingredients, instructions, image || null, id]
  );
};

export const deleteRecipe = (id) => {
  db.runSync(`DELETE FROM recipes WHERE id = ?;`, [id]);
};

export default db;
