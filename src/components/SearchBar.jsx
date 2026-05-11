import React from 'react'

function SearchBar({ 
    inStockOnly, 
    setInStockOnly,
    showDog,
    setShowDog,
    showCat,
    setShowCat,
    showBird,
    setShowBird
}) {
    return (
        <div className="products__top-filter">
            <label>
                <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                />{" "}
                ALL
            </label>

            <label>
                <input
                    type="checkbox"
                    checked={showCat}
                    onChange={(e) => setShowCat(e.target.checked)}
                />{" "}
                CAT
            </label>

            <label>
                <input
                    type="checkbox"
                    checked={showDog}
                    onChange={(e) => setShowDog(e.target.checked)}
                />{" "}
                DOG
            </label>

            <label>
                <input
                    type="checkbox"
                    checked={showBird}
                    onChange={(e) => setShowBird(e.target.checked)}
                />{" "}
                BIRD
            </label>
        </div>
    )
}

export default SearchBar