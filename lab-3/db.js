import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("recipes.db");

export async function initDatabase() {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      cuisine TEXT NOT NULL,
      image TEXT,
      ingredients TEXT NOT NULL,
      instructions TEXT NOT NULL
    );
  `);
}

export async function insertRecipe(recipe) {
  const result = await db.runAsync(
    `
    INSERT INTO recipes 
    (name, category, cuisine, image, ingredients, instructions)
    VALUES (?, ?, ?, ?, ?, ?);
    `,
    [
      recipe.name,
      recipe.category,
      recipe.cuisine,
      recipe.image,
      JSON.stringify(recipe.ingredients),
      recipe.instructions,
    ]
  );

  return result.lastInsertRowId;
}

export async function getAllRecipes() {
  const rows = await db.getAllAsync(`
    SELECT * FROM recipes
    ORDER BY id DESC;
  `);

  return rows.map(mapRecipeFromDatabase);
}

export async function getRecipeById(id) {
  const row = await db.getFirstAsync(
    `
    SELECT * FROM recipes
    WHERE id = ?;
    `,
    [id]
  );

  return row ? mapRecipeFromDatabase(row) : null;
}

export async function updateRecipe(id, recipe) {
  await db.runAsync(
    `
    UPDATE recipes
    SET name = ?, category = ?, cuisine = ?, image = ?, ingredients = ?, instructions = ?
    WHERE id = ?;
    `,
    [
      recipe.name,
      recipe.category,
      recipe.cuisine,
      recipe.image,
      JSON.stringify(recipe.ingredients),
      recipe.instructions,
      id,
    ]
  );
}

export async function deleteRecipe(id) {
  await db.runAsync(
    `
    DELETE FROM recipes
    WHERE id = ?;
    `,
    [id]
  );
}

function mapRecipeFromDatabase(row) {
  return {
    id: row.id.toString(),
    name: row.name,
    category: row.category,
    cuisine: row.cuisine,
    image: row.image,
    ingredients: JSON.parse(row.ingredients),
    instructions: row.instructions,
  };
}

export default db;