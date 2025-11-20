// lib/db.js
import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseAsync('recipes.db');

// Inițializează tabela recipes
export function initDB() {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        ingredients TEXT NOT NULL,
        instructions TEXT NOT NULL,
        image TEXT
      );`,
      [],
      () => console.log('Tabela recipes creată sau deja există'),
      (_, err) => { console.log('Eroare initDB:', err); return true; }
    );
  });
}

// Adaugă o rețetă nouă
export function insertRecipe(recipe, callback) {
  const { name, ingredients, instructions, image } = recipe;
  db.transaction(tx => {
    tx.executeSql(
      `INSERT INTO recipes (name, ingredients, instructions, image) VALUES (?, ?, ?, ?)`,
      [name, ingredients, instructions, image],
      (_, result) => callback && callback(null, result),
      (_, err) => { console.log('Eroare insertRecipe:', err); return true; }
    );
  });
}

// Citește toate rețetele
export function getAllRecipes(callback) {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT * FROM recipes ORDER BY id DESC`,
      [],
      (_, { rows }) => callback && callback(null, rows._array),
      (_, err) => { console.log('Eroare getAllRecipes:', err); return true; }
    );
  });
}

// Găsește o rețetă după ID
export function getRecipeById(id, callback) {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT * FROM recipes WHERE id = ?`,
      [id],
      (_, { rows }) => callback && callback(null, rows._array[0]),
      (_, err) => { console.log('Eroare getRecipeById:', err); return true; }
    );
  });
}

// Șterge o rețetă
export function deleteRecipe(id, callback) {
  db.transaction(tx => {
    tx.executeSql(
      `DELETE FROM recipes WHERE id = ?`,
      [id],
      (_, result) => callback && callback(null, result),
      (_, err) => { console.log('Eroare deleteRecipe:', err); return true; }
    );
  });
}
