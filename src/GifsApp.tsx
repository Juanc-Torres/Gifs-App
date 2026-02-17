import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'
import { PreviousSearches } from './gifs/PreviousSearches'
import { GifList } from './gifs/GifList'
import { useState } from 'react'
import { getGifsByQuery } from './gifs/actions/get-gifs-by-action'
import type { Gif } from './gifs/interfaces/gif.interface'

export const GifsApp = () => {
  const [gifs, setGifs] = useState<Gif[]>([])
  const [previousTeams, setPreviousTeams] = useState<string[]>([])

  const handleTermClicked = (term: string) =>{
    console.log({term});
    
  };

  const handleSearch = async (query: string = '') => {
    query = query.trim().toLowerCase();
    if (query.length === 0 ) return;

    /* no repetir */
    if (previousTeams.includes(query)) return

    /* maximo de 8 elementos de historial*/
     setPreviousTeams( [query, ...previousTeams].slice(0,7))

    const gifs = await getGifsByQuery(query);
   setGifs(gifs)
    
    /* console.log({query}); */
    
  }

  return (
    <>
    {/* header importación */}
   < CustomHeader  tittle='Buscador de Gifs' descripcion='Los mejores gifs'/>

    {/* buscador */}
    <SearchBar  
    placeholder="Busca el gif perfecto"
    onQuery={handleSearch}
    
    />

    {/* Historial de busquedas  */}
    <PreviousSearches searches={previousTeams} 
    onLabelClicked={handleTermClicked}/>

    {/* gifList */}
    <GifList gifs={gifs}/>
    
    </>
  )
}
