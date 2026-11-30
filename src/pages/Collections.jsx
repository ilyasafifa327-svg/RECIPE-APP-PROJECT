import React from 'react';
import {Link,useSearchParams} from 'react-router-dom';

const collections=[
 {name:'Summer recipes',description:'Fresh vegetables, seasonal fruit, salads and refreshing light meals.',image:'photo-1547592180-85f173990554',search:'salad'},
 {name:'Seasonal Harvest',description:'Vegetables, grains, pulses and traditional seasonal meals.',image:'photo-1478144592103-25e218a04891',search:'vegetarian'},
 {name:'Winter comfort',description:'Slow warmth and hearty dishes for colder days.',image:'photo-1547592166-23ac45744acd',search:'soup'},
 {name:'Spring freshness',description:'Tender greens and bright garden-inspired cooking.',image:'photo-1512621776951-a57141f2eefd',search:'vegetable'},
 {name:'Festive table',description:'Generous dishes made for gathering and celebration.',image:'photo-1555939594-58d7cb561ad1',search:'chicken'},
 {name:'Healthy everyday',description:'Simple, colourful everyday nourishment.',image:'photo-1498837167922-ddd27525d352',search:'healthy'}
];

export default function Collections(){
 const [params]=useSearchParams();const active=params.get('collection');
 const visible=active==='summer'?collections.slice(0,1):active==='harvest'?collections.slice(1,2):collections;
 return <div className="page collection-page"><header className="pagehead"><div><small>Curated by season</small><h1>Editorial <em>Collections</em></h1></div></header><div className="collections">{visible.map(collection=><Link key={collection.name} to={`/recipes?search=${collection.search}`}><img src={`https://images.unsplash.com/${collection.image}?auto=format&fit=crop&w=900&q=85`} alt={collection.name}/><div><small>HERBÉLLE collection</small><h2>{collection.name}</h2><p>{collection.description}</p></div></Link>)}</div></div>;
}


    