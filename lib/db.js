import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

let db;
let webStorage = {};

export function getDb(){
  if (Platform.OS === 'web') {
    
    return {
      execAsync: async (sql) => {
        if (sql.includes('CREATE TABLE')) {
          
          if (!localStorage.getItem('recipes')) {
            localStorage.setItem('recipes', JSON.stringify([]));
          }
        }
      },
      runAsync: async (sql, params) => {
        const recipes = JSON.parse(localStorage.getItem('recipes') || '[]');
        const newRecipe = {
          id: recipes.length + 1,
          name: params[0],
          image: params[1],
          ingredients: params[2],
          instructions: params[3],
          category: params[4],
          area: params[5]
        };
        recipes.push(newRecipe);
        localStorage.setItem('recipes', JSON.stringify(recipes));
      },
      getAllAsync: async (sql) => {
        return JSON.parse(localStorage.getItem('recipes') || '[]');
      },
      getFirstAsync: async (sql, params) => {
        const recipes = JSON.parse(localStorage.getItem('recipes') || '[]');
        return recipes.find(r => r.id === parseInt(params[0])) || null;
      }
    };
  } else {
    
    if (!db) db = SQLite.openDatabaseSync('cookbook.db');
    return db;
  }
}

export async function initDb(){
  const dbi = getDb();
  if (Platform.OS !== 'web') {
    await dbi.execAsync(`CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      image TEXT,
      ingredients TEXT,
      instructions TEXT,
      category TEXT,
      area TEXT
    );`);
  } else {
    
    await dbi.execAsync('CREATE TABLE IF NOT EXISTS recipes');
  }
}

export async function addRecipe(data){
  const { name, image, ingredients, instructions, category, area } = data;
  const database = getDb();
  await database.runAsync(
    'INSERT INTO recipes (name, image, ingredients, instructions, category, area) VALUES (?,?,?,?,?,?)',
    [name, image || '', JSON.stringify(ingredients||[]), instructions || '', category || '', area || '']
  );
}

export async function listRecipes(){
  const rs = await getDb().getAllAsync('SELECT * FROM recipes ORDER BY id DESC');
  return rs.map(r => ({...r, ingredients: safeParse(r.ingredients)}));
}

export async function getRecipe(id){
  const rs = await getDb().getFirstAsync('SELECT * FROM recipes WHERE id=?', [id]);
  if (!rs) return null;
  return { ...rs, ingredients: safeParse(rs.ingredients) };
}

function safeParse(t){
  try { return JSON.parse(t||'[]'); } catch { return []; }
}
