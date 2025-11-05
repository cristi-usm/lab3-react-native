import * as SQLite from "expo-sqlite";

export interface LocalRecipe {
  id?: number;
  name: string;
  ingredients: string;
  instructions: string;
  image?: string;
  createdAt: string;
}

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;

  async init(): Promise<void> {
    try {
      this.db = await SQLite.openDatabaseAsync("cookbook.db");
      await this.createTables();
    } catch (error) {
      console.error("Failed to initialize database:", error);
      throw error;
    }
  }

  private async createTables(): Promise<void> {
    if (!this.db) throw new Error("Database not initialized");

    const query = `
      CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        ingredients TEXT NOT NULL,
        instructions TEXT NOT NULL,
        image TEXT,
        created_at TEXT NOT NULL
      );
    `;

    await this.db.execAsync(query);
  }

  async addRecipe(recipe: Omit<LocalRecipe, "id">): Promise<number> {
    if (!this.db) throw new Error("Database not initialized");

    const result = await this.db.runAsync(
      "INSERT INTO recipes (name, ingredients, instructions, image, created_at) VALUES (?, ?, ?, ?, ?)",
      recipe.name,
      recipe.ingredients,
      recipe.instructions,
      recipe.image || null,
      recipe.createdAt
    );

    return result.lastInsertRowId;
  }

  async getAllRecipes(): Promise<LocalRecipe[]> {
    if (!this.db) throw new Error("Database not initialized");

    const result = await this.db.getAllAsync(
      "SELECT * FROM recipes ORDER BY created_at DESC"
    );

    return result.map((row: any) => ({
      id: row.id,
      name: row.name,
      ingredients: row.ingredients,
      instructions: row.instructions,
      image: row.image,
      createdAt: row.created_at,
    }));
  }

  async getRecipeById(id: number): Promise<LocalRecipe | null> {
    if (!this.db) throw new Error("Database not initialized");

    const result = await this.db.getFirstAsync(
      "SELECT * FROM recipes WHERE id = ?",
      id
    );

    if (!result) return null;

    return {
      id: (result as any).id,
      name: (result as any).name,
      ingredients: (result as any).ingredients,
      instructions: (result as any).instructions,
      image: (result as any).image,
      createdAt: (result as any).created_at,
    };
  }

  async deleteRecipe(id: number): Promise<void> {
    if (!this.db) throw new Error("Database not initialized");

    await this.db.runAsync("DELETE FROM recipes WHERE id = ?", id);
  }

  async updateRecipe(id: number, recipe: Partial<LocalRecipe>): Promise<void> {
    if (!this.db) throw new Error("Database not initialized");

    const fields: string[] = [];
    const values: any[] = [];

    if (recipe.name !== undefined) {
      fields.push("name = ?");
      values.push(recipe.name);
    }
    if (recipe.ingredients !== undefined) {
      fields.push("ingredients = ?");
      values.push(recipe.ingredients);
    }
    if (recipe.instructions !== undefined) {
      fields.push("instructions = ?");
      values.push(recipe.instructions);
    }
    if (recipe.image !== undefined) {
      fields.push("image = ?");
      values.push(recipe.image);
    }

    if (fields.length === 0) return;

    values.push(id);
    const query = `UPDATE recipes SET ${fields.join(", ")} WHERE id = ?`;

    await this.db.runAsync(query, ...values);
  }
}

export const databaseService = new DatabaseService();
