import React from 'react'

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className='search'>
      <div>
        <img src="search.svg" alt="search" />
        <input type="text" 
              placeholder='Busca entre cientos de peliculas' 
              value={searchTerm}
              onChange={(e)=> setSearchTerm(e.target.value)} 
        />
      </div>
    </div>
  )
}

export default Search