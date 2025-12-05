import { Link } from 'react-router-dom';
import { Users, Fuel, Gauge, ArrowRight, Star } from 'lucide-react';

const CarCard = ({ car }) => {
  return (
    <div className="card group h-full flex flex-col">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center shadow-sm">
          <Star className="h-4 w-4 text-accent fill-accent mr-1" />
          <span className="text-sm font-bold text-secondary-900">{car.rating}</span>
        </div>
        <div className="absolute top-3 left-3 bg-primary-600 text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm">
          {car.category}
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-secondary-900 group-hover:text-primary-600 transition-colors">
              {car.name}
            </h3>
            <p className="text-sm text-secondary-500">{car.brand}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-primary-600">${car.price}</p>
            <p className="text-xs text-secondary-400">/ day</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 my-4 py-4 border-t border-b border-secondary-100">
          <div className="flex flex-col items-center text-center">
            <Gauge className="h-5 w-5 text-secondary-400 mb-1" />
            <span className="text-xs text-secondary-600">{car.transmission}</span>
          </div>
          <div className="flex flex-col items-center text-center border-l border-r border-secondary-100">
            <Fuel className="h-5 w-5 text-secondary-400 mb-1" />
            <span className="text-xs text-secondary-600">{car.fuelType}</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Users className="h-5 w-5 text-secondary-400 mb-1" />
            <span className="text-xs text-secondary-600">{car.seats} Seats</span>
          </div>
        </div>

        <div className="mt-auto pt-2">
          <Link
            to={`/cars/${car.id}`}
            className="w-full btn btn-primary flex items-center justify-center group-hover:bg-primary-700"
          >
            Rent Now
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
