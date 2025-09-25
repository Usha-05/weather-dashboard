
import React, { useState, useEffect } from 'react';

export default function Favorites({ onSelect }) {
  const [favorites, setFavorites] = useState(()=> {
    try {
      return JSON.parse(localStorage.getItem('favorites')) || [];
    } catch { return []; }
  });
  const [value, setValue] = useState('');
  useEffect(()=> localStorage.setItem('favorites', JSON.stringify(favorites)), [favorites]);

  const add = () => {
    if (!value) return;
    if (favorites.includes(value)) return setValue('');
    setFavorites([value, ...favorites]);
    setValue('');
  };
  const remove = (city) => setFavorites(favorites.filter(f=>f!==city));
  return (
    <div className="favorites">
      <h3>Favorites</h3>
      <div className="fav-input">
        <input value={value} onChange={e=>setValue(e.target.value)} placeholder="Add city"/>
        <button onClick={add}>Add</button>
      </div>
      <ul>
        {favorites.map(c=>(
          <li key={c}>
            <button onClick={()=>onSelect(c)} className="link">{c}</button>
            <button onClick={()=>remove(c)}>x</button>
          </li>
        ))}
        {favorites.length===0 && <li>No favorites yet</li>}
      </ul>
    </div>
  );
}
