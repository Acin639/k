import React from 'react';

export default function Carousel({movies,imgBase}){
  return(
    <div style={{padding:'10px'}}>
      <h2 style={{fontSize:'1.4rem',marginBottom:'10px'}}>Trending</h2>
      <div style={{
        display:'flex',
        overflowX:'auto',
        gap:'10px'
      }}>
        {movies.map(m=>(
          <img key={m.id}
            src={imgBase + m.poster_path}
            alt=""
            style={{
              width:'120px',
              height:'180px',
              objectFit:'cover',
              borderRadius:'8px',
              flexShrink:0
            }}
          />
        ))}
      </div>
    </div>
  )
}
