import "./App.css";
import { Routes, Route } from "react-router-dom";
import useHotels from "./hooks/useHotels";
import filterHotels from "./utils/filterHotels";
import HotelDetails from "./components/HotelDetails/HotelDetails";
import ScrollToTop from "./components/common/ScrollToTop";
import SiteHeader from "./components/common/SiteHeader";
import HomePage from "./pages/HomePage";
import { useState } from "react";
import FavoritesPage from "./pages/FavoritesPage";

function App() {
  const { hotels, isLoading, error } = useHotels();
  const [appliedSearch, setAppliedSearch] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const [priceRange, setPriceRange] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const cities = [
    ...new Set(hotels.map((hotel) => hotel.city).filter(Boolean)),
  ];

  const prices = hotels
    .map((hotel) => Number(hotel.price))
    .filter((price) => Number.isFinite(price) && price > 0);

  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 10000000;

  const currentPriceRange = priceRange ?? {
    min: minPrice,
    max: maxPrice,
  };

  const amenities = [
    ...new Set(hotels.flatMap((hotel) => hotel.amenities ?? [])),
  ].sort();

  const handleAmenityChange = (amenity) => {
    setSelectedAmenities((current) =>
      current.includes(amenity)
        ? current.filter((item) => item !== amenity)
        : [...current, amenity],
    );
  };

  const handleResetFilters = () => {
    setPriceRange(null);
    setMinRating(0);
    setSelectedAmenities([]);
  };

  const filteredHotels = filterHotels(hotels, {
    selectedCity,
    appliedSearch,
    priceRange: currentPriceRange,
    minRating,
    selectedAmenities,
  });

  const handleSearch = (search) => {
    setAppliedSearch(search);
  };

  return (
    <div className="app">
      <SiteHeader hotels={hotels} onSearch={handleSearch} />
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              cities={cities}
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              appliedSearch={appliedSearch}
              minPrice={minPrice}
              maxPrice={maxPrice}
              currentPriceRange={currentPriceRange}
              setPriceRange={setPriceRange}
              minRating={minRating}
              setMinRating={setMinRating}
              amenities={amenities}
              selectedAmenities={selectedAmenities}
              handleAmenityChange={handleAmenityChange}
              handleResetFilters={handleResetFilters}
              filteredHotels={filteredHotels}
              isLoading={isLoading}
              error={error}
            />
          }
        />
        <Route path="/favorites" element={<FavoritesPage hotels={hotels} />} />

        <Route
          path="/hotels/:id"
          element={<HotelDetails hotels={hotels} isLoading={isLoading} error={error}
           />}
        />
      </Routes>
    </div>
  );
}

export default App;
