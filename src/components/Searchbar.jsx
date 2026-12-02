import React, { useState } from 'react'

export default function Searchbar({ onSearch }) {

    const [city, setCity] = useState('')
    const handleChange = async () => {
        if (!city.trim()) return;
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`)
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            onSearch(data.results[0])
        } else {
            console.log("Not Found")
        }

        console.log(data)
    }
    return (
        <div className='searchbar'>
            <input type='text'
                placeholder='Search for a city...'
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        handleChange()
                    }
                }} />


            <button onClick={handleChange}>Search</button>
        </div>
    )
}
