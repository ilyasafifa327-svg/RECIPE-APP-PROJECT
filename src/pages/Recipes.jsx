import React,{useEffect,useRef,useState} from 'react';
import {Search,X,ChevronDown} from 'lucide-react';
import {useNavigate,useSearchParams} from 'react-router-dom';
import useRecipes from '../hooks/useRecipes';
import RecipeCard from '../components/RecipeCard';
import {filterByArea,filterByCategory,searchMeals} from '../services/mealApi';

const cats=['All','Dessert','Seafood','Chicken','Breakfast','Vegetarian','Pasta'];
export default function Recipes(){
 const [params]=useSearchParams();const navigate=useNavigate();const [q,setQ]=useState(params.get('search')||'');const initial=params.get('category')||'All';const [cat,setCat]=useState(initial);const [custom,setCustom]=useState([]);const [suggestions,setSuggestions]=useState([]);const [open,setOpen]=useState(false);const [active,setActive]=useState(-1);const [meta,setMeta]=useState(null);const base=useRecipes(q||params.get('area')||'chicken');const timer=useRef();
 useEffect(()=>{const area=params.get('area');if(area)return;clearTimeout(timer.current);if(!q.trim()){setSuggestions([]);setOpen(false);return}timer.current=setTimeout(async()=>{try{const r=await searchMeals(q.trim());const results=r.data.meals||[];setSuggestions(results.slice(0,8));setCustom(results);setMeta({provider:'TheMealDB',endpoint:r.endpoint,status:'Connected',count:results.length,lastFetch:new Date().toLocaleTimeString(),source:'API'});setOpen(true)}catch{setOpen(false);setMeta({provider:'TheMealDB',status:'Offline',source:'Local fallback',lastFetch:new Date().toLocaleTimeString(),count:0})}},300);return()=>clearTimeout(timer.current)},[q,params]);
 useEffect(()=>{let live=true;const area=params.get('area');if(area){filterByArea(area).then(r=>{if(live){const meals=(r.data.meals||[]).map(x=>({...x,strArea:area,strCategory:x.strCategory||'Recipe'}));setCustom(meals);setMeta({provider:'TheMealDB',endpoint:`filter.php?a=${area}`,status:'Connected',count:meals.length,lastFetch:new Date().toLocaleTimeString(),source:'API'})}}).catch(()=>setMeta(m=>({...m,status:'Offline'})));return()=>{live=false}};if(cat==='All')return()=>{live=false};filterByCategory(cat).then(r=>{if(live){const meals=(r.data.meals||[]).map(x=>({...x,strCategory:cat,strArea:x.strArea||'International'}));setCustom(meals);setMeta({provider:'TheMealDB',endpoint:`filter.php?c=${cat}`,status:'Connected',count:meals.length,lastFetch:new Date().toLocaleTimeString(),source:'API'})}}).catch(()=>setMeta(m=>({...m,status:'Offline'})));return()=>{live=false}},[cat,params]);
 const shown=params.get('area')?custom:(cat==='All'?(q?custom:base.recipes):custom);
 const choose=r=>{setOpen(false);setQ(r.strMeal);navigate(`/recipe/${r.idMeal}`)};
 const keys=e=>{if(!open||!suggestions.length)return;if(e.key==='ArrowDown'){e.preventDefault();setActive(v=>Math.min(v+1,suggestions.length-1))}if(e.key==='ArrowUp'){e.preventDefault();setActive(v=>Math.max(v-1,0))}if(e.key==='Enter'&&active>=0){e.preventDefault();choose(suggestions[active])}if(e.key==='Escape')setOpen(false)};
 const highlight=(text='')=>text.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`,'ig'),'<mark>$1</mark>');
 return <div className="page explore-page">
  <header className="explore-header pagehead"><div><small>Discover the rooted kitchen</small><h1>Explore <em>Recipes</em></h1></div></header>
  <section className="explore-controls">
   <div className="categoryrail">{cats.map(c=><button key={c} className={cat===c?'active':''} onClick={()=>{setCat(c);if(params.get('category')||params.get('area'))navigate('/recipes')}}>{c}</button>)}</div>
   <div className="explore-search autocomplete">
    <div className="search"><Search/><input value={q} onChange={e=>{setQ(e.target.value);setActive(-1)}} onKeyDown={keys} onFocus={()=>q&&setOpen(true)} placeholder="What's cooking?" aria-label="Search recipes"/>{q&&<button className="clear-search" onClick={()=>{setQ('');setCustom([]);setOpen(false)}} aria-label="Clear search"><X/></button>}</div>
    {open&&<div className="suggestions"><small>Matching recipes</small>{suggestions.length?suggestions.map((r,i)=><button key={r.idMeal} className={active===i?'active':''} onClick={()=>choose(r)}><img src={r.strMealThumb} alt=""/><span dangerouslySetInnerHTML={{__html:highlight(r.strMeal)}}/><b>{r.strCategory||'Recipe'}</b></button>):<p>No matching recipes. Try a category or ingredient.</p>}</div>}
   </div>
  </section>
  {params.get('area')&&<p className="category-state">Showing <b>{params.get('area')}</b> cuisine recipes</p>}
  <div className="editorial-grid">{shown.map((r,i)=><RecipeCard key={r.idMeal} recipe={r} large={i===0||i===5}/>)}</div>
  {q&&shown.length===0&&<div className="empty"><h2>No matching recipes</h2><p>Try another name, ingredient or cuisine.</p></div>}
  <details className="api-panel"><summary>LIVE RECIPE API <ChevronDown/></summary><div>{Object.entries(meta||base.meta).map(([k,v])=><p key={k}><span>{k.replace(/([A-Z])/g,' $1')}</span><b>{String(v??'—')}</b></p>)}</div></details>
 </div>;
}
