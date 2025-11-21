import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('cookbook.db');

export function initDb() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      ingredients TEXT NOT NULL,
      instructions TEXT NOT NULL,
      imageUri TEXT
    );
  `);
}

export function insertRecipe(recipe) {
  db.runSync(
    `
      INSERT INTO recipes (name, ingredients, instructions, imageUri)
      VALUES (?, ?, ?, ?);
    `,
    [
      recipe.name,
      recipe.ingredients,
      recipe.instructions,
      recipe.imageUri ?? null
    ]
  );
}

export function getAllRecipes() {
  return db.getAllSync(`SELECT * FROM recipes ORDER BY id DESC;`);
}

export function getRecipeById(id) {
  return db.getFirstSync(
    `SELECT * FROM recipes WHERE id = ?;`,
    [id]
  );
}
