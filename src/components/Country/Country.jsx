import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries }) => {
  const currency = Object.entries(country.currencies.currencies);
  const languages = Object.entries(country.languages.languages);
  const [visited, setVisited] = useState(false);
  //   console.log(languages);
  const handleVisited = () => {
    setVisited(!visited);
    handleVisitedCountries();
  };
  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name: {country.name.common}</h3>
      <button onClick={handleVisited}>
        {visited ? "Visited" : "Not Visited"}
      </button>
      <p>
        <strong>Official full name:</strong> {country.name.official}
      </p>
      <p>
        <strong>Region: </strong>
        {country.region.region}
      </p>
      <p>
        <strong>Capital: </strong>
        {country.capital.capital}
      </p>
      <div>
        <strong>Continents: </strong>
        {country.continents.continents.map((continent) => (
          <ul key={continent}>
            <li>{continent}</li>
          </ul>
        ))}
      </div>
      <p>
        <strong>Currencies: {" "}</strong> /*for empy space*/
        {currency.map(([code, details]) => (
          <span key={code}>
            {details.name} ({code}) - {details.symbol}
          </span>
        ))}
      </p>
      <div>
        <strong>Languages: </strong>
        {languages.map(([code, language]) => (
          <ul key={code}>
            <li>
              {code} - {language}
            </li>
          </ul>
        ))}
      </div>
      <p>
        <strong>Area: </strong>
        {country.area.area}
      </p>
      <p>
        <strong>Population: </strong>
        {country.population.population}
      </p>
    </div>
  );
};

export default Country;
