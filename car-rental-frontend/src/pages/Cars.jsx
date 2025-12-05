import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import CarCard from '../components/common/CarCard';

const Cars = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState(1000);
  const [selectedTransmissions, setSelectedTransmissions] = useState([]);
  const [sortBy, setSortBy] = useState('price-asc');

  // Mock data - replace with API call later
  const cars = [
    {
      id: 1,
      name: 'Tesla Model S',
      brand: 'Tesla',
      price: 150,
      category: 'Luxury',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.9,
      transmission: 'Auto',
      fuelType: 'Electric',
      seats: 5,
    },
    {
      id: 2,
      name: 'BMW M4 Competition',
      brand: 'BMW',
      price: 180,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.8,
      transmission: 'Auto',
      fuelType: 'Petrol',
      seats: 4,
    },
    {
      id: 3,
      name: 'Mercedes G-Wagon',
      brand: 'Mercedes',
      price: 250,
      category: 'SUV',
      image: 'https://images.unsplash.com/photo-1520050206274-a1ae83791ebc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 5.0,
      transmission: 'Auto',
      fuelType: 'Diesel',
      seats: 5,
    },
    {
      id: 4,
      name: 'Audi RS e-tron GT',
      brand: 'Audi',
      price: 200,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1614200187524-dc411c87269c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.9,
      transmission: 'Auto',
      fuelType: 'Electric',
      seats: 4,
    },
    {
      id: 5,
      name: 'Porsche 911 Carrera',
      brand: 'Porsche',
      price: 300,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1503376763036-066120622c74?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 5.0,
      transmission: 'Auto',
      fuelType: 'Petrol',
      seats: 2,
    },
    {
      id: 6,
      name: 'Range Rover Sport',
      brand: 'Land Rover',
      price: 220,
      category: 'SUV',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.7,
      transmission: 'Auto',
      fuelType: 'Hybrid',
      seats: 5,
    },
  ];

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => {
      if (category === 'All') return [];
      if (prev.includes(category)) return prev.filter(c => c !== category);
      return [...prev, category];
    });
  };

  const handleTransmissionChange = (type) => {
    setSelectedTransmissions(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         car.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(car.category);
    const matchesPrice = car.price <= priceRange;
    const matchesTransmission = selectedTransmissions.length === 0 || selectedTransmissions.includes(car.transmission);
    
    return matchesSearch && matchesCategory && matchesPrice && matchesTransmission;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Header */}
      <div className="bg-secondary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Fleet</h1>
          <p className="text-secondary-400 text-lg max-w-2xl">
            Choose from our extensive collection of premium vehicles. Whether you need a luxury sedan for business or a sports car for leisure, we have the perfect ride for you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary-400" />
            <input
              type="text"
              placeholder="Search by car name or brand..."
              className="input-field pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="btn btn-outline flex items-center gap-2 flex-1 md:flex-none lg:hidden"
            >
              <Filter className="h-4 w-4" />
              Filters
            </button>
            <div className="relative flex-1 md:flex-none">
              <select 
                className="input-field cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="price-asc">Sort by Price: Low to High</option>
                <option value="price-desc">Sort by Price: High to Low</option>
                <option value="rating">Sort by Rating</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex gap-8">
        {/* Sidebar Filters - Desktop */}
        <aside className={`w-64 flex-shrink-0 hidden lg:block`}>
          <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <SlidersHorizontal className="h-5 w-5 text-secondary-500" />
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-3">Category</h4>
                <div className="space-y-2">
                  {['Luxury', 'Sports', 'SUV', 'Sedan', 'Electric'].map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryChange(cat)}
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500" 
                      />
                      <span className="text-secondary-600 text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Max Price: ${priceRange}</h4>
                <input 
                  type="range" 
                  min="0" 
                  max="1000" 
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-primary-600" 
                />
                <div className="flex justify-between text-sm text-secondary-500 mt-2">
                  <span>$0</span>
                  <span>$1000+</span>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Transmission</h4>
                <div className="space-y-2">
                  {['Auto', 'Manual'].map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedTransmissions.includes(type)}
                        onChange={() => handleTransmissionChange(type)}
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500" 
                      />
                      <span className="text-secondary-600 text-sm">{type === 'Auto' ? 'Automatic' : 'Manual'}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Car Grid */}
        <div className="flex-1">
          {filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCars.map((car) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  layout
                >
                  <CarCard car={car} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-secondary-500">No cars found matching your criteria.</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategories([]);
                  setPriceRange(1000);
                  setSelectedTransmissions([]);
                }}
                className="mt-4 btn btn-outline"
              >
                Clear Filters
              </button>
            </div>
          )}
          
          {/* Pagination */}
          {filteredCars.length > 0 && (
            <div className="mt-12 flex justify-center gap-2">
              <button className="btn btn-outline px-4">Previous</button>
              <button className="btn btn-primary px-4">1</button>
              <button className="btn btn-outline px-4">Next</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cars;
