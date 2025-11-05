export interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  [key: string]: any; // For dynamic ingredient and measure properties
}

export interface RecipeDetails extends Recipe {
  ingredients: { name: string; measure: string }[];
}

class TheMealDBService {
  private baseUrl = "https://www.themealdb.com/api/json/v1/1";

  async searchRecipes(query: string): Promise<Recipe[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/search.php?s=${encodeURIComponent(query)}`
      );
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error("Error searching recipes:", error);
      throw new Error("Failed to search recipes");
    }
  }

  async getRecipesByCategory(category: string): Promise<Recipe[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/filter.php?c=${encodeURIComponent(category)}`
      );
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error("Error fetching recipes by category:", error);
      throw new Error("Failed to fetch recipes by category");
    }
  }

  async getRecipeById(id: string): Promise<RecipeDetails | null> {
    try {
      const response = await fetch(`${this.baseUrl}/lookup.php?i=${id}`);
      const data = await response.json();

      if (!data.meals || !data.meals[0]) {
        return null;
      }

      const meal = data.meals[0];

      // Extract ingredients and measurements
      const ingredients = [];
      for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim()) {
          ingredients.push({
            name: ingredient.trim(),
            measure: measure?.trim() || "",
          });
        }
      }

      return {
        ...meal,
        ingredients,
      };
    } catch (error) {
      console.error("Error fetching recipe by id:", error);
      throw new Error("Failed to fetch recipe details");
    }
  }

  async getCategories(): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}/categories.php`);
      const data = await response.json();
      return data.categories?.map((cat: any) => cat.strCategory) || [];
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw new Error("Failed to fetch categories");
    }
  }

  async getRandomRecipe(): Promise<Recipe | null> {
    try {
      const response = await fetch(`${this.baseUrl}/random.php`);
      const data = await response.json();
      return data.meals?.[0] || null;
    } catch (error) {
      console.error("Error fetching random recipe:", error);
      throw new Error("Failed to fetch random recipe");
    }
  }
}

export const themealdbService = new TheMealDBService();
