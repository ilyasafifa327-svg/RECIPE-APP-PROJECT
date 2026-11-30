import React,{useEffect,useState} from 'react';
import {Plus,Trash2,Replace} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {searchMeals} from '../services/mealApi';

const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const meals=['Breakfast','Lunch','Dinner','Snacks'];

export default function Planner(){
 const {planner,setPlanner,shopping,setShopping}=useApp();const [recipes,setRecipes]=useState([]);
 useEffect(()=>{let live=true;searchMeals('chicken').then(r=>{if(live)setRecipes(r.data.meals||[])}).catch(()=>{});return()=>{live=false}},[]);
 const add=(day,meal)=>{const choices=recipes.length?recipes:[{strMeal:'Seasonal HERBÉLLE recipe'}];const index=(planner[`${day}-${meal}`]||[]).length;const recipe=choices[index%choices.length]?.strMeal||'Seasonal HERBÉLLE recipe';setPlanner(p=>({...p,[`${day}-${meal}`]:[...(p[`${day}-${meal}`]||[]),recipe]}))};
 const replace=(day,meal,index)=>{const choices=recipes.length?recipes:[{strMeal:'Seasonal HERBÉLLE recipe'}];const recipe=choices[(index+1)%choices.length]?.strMeal||'Seasonal HERBÉLLE recipe';setPlanner(p=>({...p,[`${day}-${meal}`]:p[`${day}-${meal}`].map((current,i)=>i===index?recipe:current)}))};
 const generate=()=>{const names=[...new Set(Object.values(planner).flat())];setShopping(p=>[...p,...names.map(name=>({id:crypto.randomUUID(),name,measure:'1',unit:'planned meal',purchased:false}))])};
 return <div className="page meal-planner-page"><header className="pagehead"><div><small>Plan with intention</small><h1>Weekly <em>Kitchen</em></h1></div><button className="yellow" onClick={generate}>Generate shopping list</button></header><div className="planner-grid">{days.map(day=><section key={day}><h2>{day}</h2>{meals.map(meal=><div className="plan-slot" key={meal}><span>{meal}</span>{(planner[`${day}-${meal}`]||[]).map((recipe,index)=><div className="planned-recipe" key={`${recipe}-${index}`}><b>{recipe}</b><button title="Replace recipe" onClick={()=>replace(day,meal,index)}><Replace/></button><button title="Remove recipe" onClick={()=>setPlanner(p=>({...p,[`${day}-${meal}`]:p[`${day}-${meal}`].filter((_,i)=>i!==index)}))}><Trash2/></button></div>)}<button className="addplan" onClick={()=>add(day,meal)}><Plus/> Add recipe</button></div>)}</section>)}</div></div>;
}
