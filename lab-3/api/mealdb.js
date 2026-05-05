const BASE = 'https://www.themealdb.com/api/json/v1/1';

export async function searchMeals(query) {
  const url = `${BASE}/search.php?s=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  const json = await res.json();
  return json.meals || [];
}

export async function listByCategory(category = 'Seafood') {
  const url = `${BASE}/filter.php?c=${encodeURIComponent(category)}`;
  const res = await fetch(url);
  const json = await res.json();
  return json.meals || [];
}

export async function getMealById(id) {
  const url = `${BASE}/lookup.php?i=${encodeURIComponent(id)}`;
  const res = await fetch(url);
  const json = await res.json();
  return (json.meals && json.meals[0]) || null;
}

export function extractIngredients(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      items.push({ name: name.trim(), measure: (measure || '').trim() });
    }
  }
  return items;
}
