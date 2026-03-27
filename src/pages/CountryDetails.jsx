import { useParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import Loader from "../components/Loader";
import gsap from "gsap";

function CountryDetails() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [error, setError] = useState(null);

  const cardRef = useRef();
  const textRef = useRef();

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch country data");
        }
        return res.json();
      })
      .then((data) => setCountry(data[0]))
      .catch((err) => setError(err));
  }, [name]);

  useEffect(() => {
    if (country) {
      gsap.from(cardRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 1,
      });

      gsap.from(textRef.current.children, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
      });
    }
  }, [country]);

  if (error) {
    throw error;
  }

  if (!country) return <Loader />;

  return (
    <div className="py-8 flex items-center justify-center px-4">
      <div
        ref={cardRef}
        className="bg-white rounded-xl shadow-xl p-6 max-w-xl w-full text-center"
      >
        {/* Flag */}
        <img
          src={country.flags.png}
          alt={country.name.common}
          className="w-full h-56 object-cover rounded-lg mb-6"
        />

        {/* Text */}
        <div ref={textRef} className="space-y-3">
          <h2 className="text-3xl font-bold text-gray-800">
            {country.name.common}
          </h2>
          <p className="text-lg">
            <span className="font-semibold">Capital:</span> {country.capital}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Population:</span>{" "}
            {country.population.toLocaleString()}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Region:</span> {country.region}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Subregion:</span> {country.subregion}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CountryDetails;