import { FaCar, FaCarSide } from "react-icons/fa";
import { MdDirectionsCar } from "react-icons/md";
import { RiCarFill } from "react-icons/ri";

const vehicles = [
  {
    type: "economy",
    label: "Economy",
    icon: FaCar,
    price: "1.0x",
    desc: "Affordable everyday rides",
  },
  {
    type: "comfort",
    label: "Comfort",
    icon: FaCarSide,
    price: "1.5x",
    desc: "Newer cars, extra legroom",
  },
  {
    type: "premium",
    label: "Premium",
    icon: MdDirectionsCar,
    price: "2.0x",
    desc: "High-end vehicles",
  },
  {
    type: "suv",
    label: "SUV",
    icon: RiCarFill,
    price: "2.5x",
    desc: "Spacious for groups",
  },
];

export default function VehicleSelector({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {vehicles.map(({ type, label, icon: Icon, price, desc }) => (
        <button
          key={type}
          type="button"
          onClick={() => onSelect(type)}
          className={`p-4 rounded-xl border-2 transition-all text-center ${
            selected === type
              ? "border-yellow-500 bg-yellow-50 shadow-md"
              : "border-gray-200 hover:border-gray-300 bg-white"
          }`}
        >
          <Icon
            className={`text-3xl mx-auto mb-2 ${
              selected === type ? "text-yellow-500" : "text-gray-500"
            }`}
          />
          <p className="font-semibold text-sm">{label}</p>
          <p className="text-xs text-gray-500">{desc}</p>
          <p className="text-xs font-bold text-yellow-600 mt-1">{price}</p>
        </button>
      ))}
    </div>
  );
}
