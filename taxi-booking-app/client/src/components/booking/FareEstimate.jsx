const multipliers = { economy: 1, comfort: 1.5, premium: 2, suv: 2.5 };
const BASE_FARE = 5;
const PER_KM = 2;

export default function FareEstimate({ vehicleType, distance }) {
  if (!distance) return null;

  const multiplier = multipliers[vehicleType] || 1;
  const fare = (BASE_FARE + distance * PER_KM) * multiplier;

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-4">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-600">Estimated Fare</p>
          <p className="text-2xl font-bold text-gray-900">${fare.toFixed(2)}</p>
        </div>
        <div className="text-right text-sm text-gray-500">
          <p>{distance} km</p>
          <p>~{Math.ceil(distance * 2)} min</p>
        </div>
      </div>
    </div>
  );
}
