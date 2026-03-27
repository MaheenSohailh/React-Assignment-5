import { Link } from "react-router-dom";

function CountryCard({ country }) {
  return (
    <Link
      to={`/country/${country.name.common}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
    >

      <img
        src={country.flags.png}
        alt={country.name.common}
        className="w-full h-40 object-cover"
      />

      <div className="p-4 text-center">
        <h3 className="font-semibold text-lg">
          {country.name.common}
        </h3>
      </div>

    </Link>
  );
}

export default CountryCard;