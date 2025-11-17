import React from 'react';

export default function Hero({movie,imgBase}){
  const bg= movie?.backdrop_path ? imgBase + movie.backdrop_path : '';
  return(
    <div style={{
      width:'100%',
      height:'70vh',
      backgroundImage:`url(${bg})`,
      backgroundSize:'cover',
      backgroundPosition:'center',
      display:'flex',
      alignItems:'flex-end',
      padding:'20px'
    }}>
      <h1 style={{fontSize:'clamp(1.5rem,5vw,3rem)'}}>{movie?.title}</h1>
    </div>
  )
}
