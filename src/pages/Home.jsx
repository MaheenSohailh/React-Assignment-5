import { useEffect, useState } from "react";
import CountryCard from "../components/CountryCard";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";

function Home() {

  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const countriesPerPage = 12;

  useEffect(() => {

    fetch("https://restcountries.com/v3.1/all?fields=name,flags,cca3,capital,population,region,subregion")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCountries(data);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.log("Fetch error:", error);
        setLoading(false);
      });

  }, []);

  if (loading) return <Loader />;

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  const lastIndex = currentPage * countriesPerPage;
  const firstIndex = lastIndex - countriesPerPage;

  const currentCountries = filtered.slice(firstIndex, lastIndex);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* Search */}
      <div className="flex justify-center mb-14">
        <input
          type="text"
          placeholder="Search country..."
          className="w-full md:w-96 border rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-600"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Countries */}
      {currentCountries.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {currentCountries.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 text-xl">
          <span className="text-4xl mb-4 text-yellow-600">😔 No Result</span>
          No countries found matching "{search}"
        </div>
      )}

      {/* Pagination */}
      {currentCountries.length > 0 && (
        <div className="mt-16 flex justify-center">
          <Pagination
            total={filtered.length}
            perPage={countriesPerPage}
            setPage={setCurrentPage}
          />
        </div>
      )}

    </div>
  );
}

export default Home;