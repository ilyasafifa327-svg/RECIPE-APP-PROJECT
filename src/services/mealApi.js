import axios from 'axios';

export const API_BASE = 'https://www.themealdb.com/api/json/v1/1';
export const mealRequest = async (endpoint) => {
  const response = await axios.get(`${API_BASE}/${endpoint}`, { timeout: 12000 });
  return { data: response.data, endpoint };
};
export const searchMeals = (q='chicken') => mealRequest(`search.php?s=${encodeURIComponent(q)}`);
export const lookupMeal = (id) => mealRequest(`lookup.php?i=${encodeURIComponent(id)}`);
export const filterByCategory = (category) => mealRequest(`filter.php?c=${encodeURIComponent(category)}`);
export const filterByArea = (area) => mealRequest(`filter.php?a=${encodeURIComponent(area)}`);
export const listCategories = () => mealRequest('categories.php');
export const listAreas = () => mealRequest('list.php?a=list');
