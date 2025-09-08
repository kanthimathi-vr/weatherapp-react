import { useState } from "react";

const WeatherForm = ({ onSearch, onLocate }) => {
  const [city, setCity] = useState("");

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        className="flex-grow px-4 py-2 border rounded"
      />
      <button
        onClick={() => onSearch(city)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Search
      </button>
      <button
        onClick={onLocate}
        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        Use My Location
      </button>
    </div>
  );
};

export default WeatherForm;
