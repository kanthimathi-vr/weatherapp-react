import { useUnit } from "../context/UnitContext";

const WeatherDisplay = ({ weather }) => {
  const { unit, toggleUnit } = useUnit();
  const { temperatureC, humidity, city } = weather;

  const tempDisplay =
  unit === "C"
    ? `${temperatureC.toFixed(1)}°C`
    : `${(((temperatureC * 9) / 5) + 32).toFixed(1)}°F`;

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{city}</h2>
        <button
          onClick={toggleUnit}
          className="px-3 py-1 bg-blue-200 rounded"
        >
          Show in °{unit === "C" ? "F" : "C"}
        </button>
      </div>
      <p className="text-lg">Temperature: {tempDisplay}</p>
      <p className="text-lg">Humidity: {humidity}%</p>
    </div>
  );
};

export default WeatherDisplay;
