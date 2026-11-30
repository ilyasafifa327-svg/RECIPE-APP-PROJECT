export async function searchUSDA(query){
  const response=await fetch(`/api/usda/foods/search?query=${encodeURIComponent(query)}&pageSize=5`,{headers:{Accept:'application/json'}});
  if(!response.ok) throw new Error('USDA service unavailable');
  return response.json();
}

export async function getUSDAIngredient(query){
  const result=await searchUSDA(query);
  const food=result?.foods?.[0];
  if(!food)return null;
  const nutrients={};
  for(const n of food.foodNutrients||[]){
    const name=(n.nutrientName||n.nutrient?.name||'').toLowerCase();
    const value=Number(n.value ?? n.amount ?? 0);
    if(name.includes('energy')) nutrients.calories=value;
    if(name.includes('protein')) nutrients.protein=value;
    if(name.includes('carbohydrate')) nutrients.carbs=value;
    if(name.includes('total lipid')||name==='fat') nutrients.fat=value;
    if(name.includes('saturated')) nutrients.saturatedFat=value;
    if(name.includes('fiber')||name.includes('fibre')) nutrients.fibre=value;
    if(name.includes('sugars, total')) nutrients.sugar=value;
    if(name.includes('sodium')) nutrients.sodium=value;
  }
  return {...nutrients,fdcId:food.fdcId,description:food.description};
}

export function estimateRecipeNutrition(recipe,servings=4){
  const [measures,names]=[[],[]];
  for(let i=1;i<=20;i++){const name=recipe[`strIngredient${i}`]?.trim();const measure=recipe[`strMeasure${i}`]?.trim();if(name){names.push(name);measures.push(measure)}}
  return {names,measures,servings};
}
