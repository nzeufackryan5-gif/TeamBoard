export default function SearchBar({ searchQuery, onSearchChange}){
    return (
        <div className="search-bar">
            <input 
                type="text"
                className="search-input" 
                placeholder="rechercher une tache"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                aria-label="Rechercher une tache"
            />

            {
                searchQuery && (
                    <button
                        type="button"
                        className="search-clear-btn"
                        onClick={()=> onSearchChange('')}
                        aria-label="Effacer la recherche"
                    >
                        Effacer
                    </button>
                )
            }
        </div>
    )
}