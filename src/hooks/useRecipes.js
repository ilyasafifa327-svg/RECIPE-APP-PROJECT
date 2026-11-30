import {useEffect,useState} from 'react';
import {searchMeals} from '../services/mealApi';

export default function useRecipes(initialSearch='chicken'){
 const [recipes,setRecipes]=useState([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState('');
 const [meta,setMeta]=useState({provider:'TheMealDB',endpoint:'',status:'Initializing',count:0,lastFetch:null,source:'API'});

 useEffect(()=>{
  let active=true;
  (async()=>{
   setLoading(true);setError('');
   try{
    const response=await searchMeals(initialSearch);
    if(!active)return;
    const meals=response.data.meals||[];
    setRecipes(meals);
    setMeta({provider:'TheMealDB',endpoint:response.endpoint,status:meals.length?'Connected':'No results',count:meals.length,lastFetch:new Date().toLocaleTimeString(),source:'API'});
   }catch{
    if(active){setError('TheMealDB is unreachable.');setMeta({provider:'TheMealDB',endpoint:`search.php?s=${initialSearch}`,status:'Offline',count:0,lastFetch:new Date().toLocaleTimeString(),source:'Local fallback'})}
   }finally{if(active)setLoading(false)}
  })();
  return()=>{active=false};
 },[initialSearch]);

 return {recipes,loading,error,meta};
}
