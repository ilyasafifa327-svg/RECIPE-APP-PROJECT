import React,{useState} from 'react';
import {Search,Heart} from 'lucide-react';
import {useApp} from '../context/AppContext';
import RecipeCard from '../components/RecipeCard';
export default function Favorites(){const {favorites}=useApp();const [q,setQ]=useState('');const shown=favorites.filter(r=>r.strMeal?.toLowerCase().includes(q.toLowerCase()));return <div className="page"><header className="pagehead"><div><small>Saved for later</small><h1>Your <em>Favorites</em></h1></div><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search favorites"/></div></header>{shown.length?<div className="editorial-grid">{shown.map(r=><RecipeCard recipe={r} key={r.idMeal}/>)}</div>:<div className="empty"><Heart/><h2>Your recipe shelf is waiting</h2><p>Tap the heart on any recipe to save it here.</p></div>}</div>}
