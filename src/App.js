import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchCountries() {
      try {
        const response = await fetch(
          "https://xcountries-backend.labs.crio.do/all"
        );
        const data = await response.json();
        setCountries(data);
      } catch (err) {
        console.error("Error fetching countries:", err);
      }
    }
    fetchCountries();
  }, []);

  // Safe filtering (handles null/undefined names)
  const filteredCountries = countries.filter((country) =>
    country?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <input
        type="text"
        className="searchBar"
        placeholder="Search for countries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="countriesGrid">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((country, index) => (
            <div className="countryCard" key={country.name + index}>
              <img src={country.flag} alt={country.name} />
              <p>{country.name}</p>
            </div>
          ))
        ) : (
          <p className="noResult">No countries found</p>
        )}
      </div>

    </div>
  );
}

export default App;

