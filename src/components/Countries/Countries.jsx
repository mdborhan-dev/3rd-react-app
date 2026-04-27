import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ CountriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (country) => {
    console.log("visted clicked", country);
   const newVisitedCountries = [...visitedCountries]
  }

  const countriesData = use(CountriesPromise);
  const countries = countriesData.countries;
  return (
    <div>
      <h1>The Countries of the world: {countries.length}</h1>
      <h3>Countries I visited: {visitedCountries.length}</h3>
      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
