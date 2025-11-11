import * as SQLite from "expo-sqlite";

let dbPromise = null;

export async function getDB() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync("cookbook.db");
    const db = await dbPromise;
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        ingredients TEXT,
        instructions TEXT,
        image TEXT
      );
    `);
  }
  return dbPromise;
}

export async function saveRecipe(name, ingredients, instructions, image) {
  const db = await getDB();
  await db.runAsync(
    "INSERT INTO recipes (name, ingredients, instructions, image) VALUES (?, ?, ?, ?)",
    [name, ingredients, instructions, image]
  );
}

export async function updateRecipe(id, name, ingredients, instructions, image) {
  const db = await getDB();
  await db.runAsync(
    "UPDATE recipes SET name = ?, ingredients = ?, instructions = ?, image = ? WHERE id = ?",
    [name, ingredients, instructions, image, id]
  );
}

export async function getAllRecipes() {
  const db = await getDB();
  return await db.getAllAsync("SELECT * FROM recipes");
}

export async function getRecipeById(id) {
  const db = await getDB();
  return await db.getFirstAsync("SELECT * FROM recipes WHERE id = ?", [id]);
}

export async function deleteRecipe(id) {
  const db = await getDB();
  await db.runAsync("DELETE FROM recipes WHERE id = ?", [id]);
}

export default {
  getDB,
  saveRecipe,
  getAllRecipes,
  getRecipeById,
};