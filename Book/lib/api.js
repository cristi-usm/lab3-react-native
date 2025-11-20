const BASE = 'https://www.themealdb.com/api/json/v1/1';

export async function searchMeals(q) {
  try {
    const r = await fetch(`${BASE}/search.php?s=${encodeURIComponent(q)}`);
    const j = await r.json();
    return j.meals || [];
  } catch (e) {
    return [];
  }
}

export async function listByCategory(cat) {
  try {
    const r = await fetch(`${BASE}/filter.php?c=${encodeURIComponent(cat)}`);
    const j = await r.json();
    return j.meals || [];
  } catch (e) {
    return [];
  }
}

export async function getMealById(id) {
  try {
    const r = await fetch(`${BASE}/lookup.php?i=${encodeURIComponent(id)}`);
    const j = await r.json();
    return (j.meals && j.meals[0]) || null;
  } catch (e) {
    return null;
  }
}
