import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Carousel from './components/Carousel';

export default function App(){
  const [hero,setHero]=useState(null);
  const [trending,setTrending]=useState([]);

  const API='f43ec82a5f24fe6190891894b7436c7a';
  const IMG='https://image.tmdb.org/t/p/original';

  useEffect(()=>{
    async function load(){
      const r=await fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${API}`);
      const d=await r.json();
      setHero(d.results?.[0]);
      setTrending(d.results||[]);
    }
    load();
  },[API]);

  return(
    <div>
      <Hero movie={hero} imgBase={IMG}/>
      <Carousel movies={trending} imgBase={IMG}/>
    </div>
  );
}
