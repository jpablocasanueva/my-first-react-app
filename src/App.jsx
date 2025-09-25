import { useState, useEffect } from 'react'
import Search from './components/search'

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONES = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
};

const App = () => {

    const [searchTerm,setSearchTerm] = useState('');
     const [errorMessage, setErrorMessage] = useState('');
    
     const fetchMovies = async () => {
    

    try {
      

      
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies. Please try again later.');
    } 
  }

   useEffect(() => {
    
  }, );



  return (
    <main>
      <div className='pattern'>

      </div>
      <div className='wrapper'>
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>Busca <span className='text-gradient'>Peliculas</span> que te gusten </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        <section>

        </section>
      </div>
      
    </main>
  )
};

export default App