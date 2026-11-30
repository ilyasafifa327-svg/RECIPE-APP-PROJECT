import React,{createContext,useContext,useEffect,useState} from 'react';
const C=createContext();
const useStored=(key,initial)=>{const [v,setV]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??initial}catch{return initial}});useEffect(()=>localStorage.setItem(key,JSON.stringify(v)),[key,v]);return[v,setV]};
export function AppProvider({children}){
 const [favorites,setFavorites]=useStored('herbelle-favorites',[]); const [pantry,setPantry]=useStored('herbelle-pantry',[]);
 const [shopping,setShopping]=useStored('herbelle-shopping',[]); const [cart,setCart]=useStored('herbelle-cart',[]);
 const [planner,setPlanner]=useStored('herbelle-planner',{}); const [personal,setPersonal]=useStored('herbelle-personal',[]); const [progress,setProgress]=useStored('herbelle-progress',{});
 const toggleFavorite=r=>setFavorites(p=>p.some(x=>x.idMeal===r.idMeal)?p.filter(x=>x.idMeal!==r.idMeal):[...p,r]);
 const addShopping=(name,measure='1',unit='item')=>setShopping(p=>[...p,{id:crypto.randomUUID(),name,measure,unit,purchased:false}]);
 const value={favorites,toggleFavorite,pantry,setPantry,shopping,setShopping,addShopping,cart,setCart,planner,setPlanner,personal,setPersonal,progress,setProgress};
 return <C.Provider value={value}>{children}</C.Provider>;
}
export const useApp=()=>useContext(C);
