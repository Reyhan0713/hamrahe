import Hero from "../components/Hero/Hero";
import HotelList from "../components/HotelList/HotelList";
import CitySelector from "../components/CitySelector/CitySelector";
import FilterPanel from "../components/FilterPanel/FilterPanel";
import SearchSummary from "../components/Search/SearchSummary";

function HomePage({
  cities,
  selectedCity,
  setSelectedCity,
  appliedSearch,
  minPrice,
  maxPrice,
  currentPriceRange,
  setPriceRange,
  minRating,
  setMinRating,
  amenities,
  selectedAmenities,
  handleAmenityChange,
  handleResetFilters,
  filteredHotels,
  isLoading,
  error,
}) {
  return (
    <>
      <Hero />

      <main className="hotelResultsLayout">
        <CitySelector
          cities={cities}
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
        />

        <section className="searchResults">
          <h2>
            {selectedCity
              ? `هتل‌های ${selectedCity}`
              : appliedSearch
                ? "نتایج جستجو"
                : "اقامتگاه‌های محبوب"}
          </h2>

          <div className="resultsWithFilters">
            <FilterPanel
              minPrice={minPrice}
              maxPrice={maxPrice}
              priceRange={currentPriceRange}
              onPriceChange={setPriceRange}
              minRating={minRating}
              onRatingChange={setMinRating}
              amenities={amenities}
              selectedAmenities={selectedAmenities}
              onAmenityChange={handleAmenityChange}
              onReset={handleResetFilters}
            />

            <div className="resultsContent">
              {isLoading ? (
                <div className="resultsMessage" role="status">
                  در حال دریافت اطلاعات اقامتگاه‌ها...
                </div>
              ) : error ? (
                <div className="resultsMessage errorMessage" role="alert">
                  <h3>دریافت اطلاعات با مشکل مواجه شد!</h3>
                  <p>لطفاً چند لحظه بعد دوباره تلاش کن.</p>
                </div>
              ) : filteredHotels.length === 0 ? (
                <div className="resultsMessage emptyMessage">
                  <h3>اقامتگاهی پیدا نشد!</h3>
                  <p>
                    متأسفانه نتیجه‌ای مطابق با جستجو و فیلترهای انتخاب‌شده پیدا
                    نکردیم. می‌تونی فیلترها رو تغییر بدی یا جستجوی دیگه‌ای انجام
                    بدی.
                  </p>
                </div>
              ) : (
                <>
                  <SearchSummary
                    search={appliedSearch}
                    resultCount={filteredHotels.length}
                  />

                  <HotelList hotels={filteredHotels} search={appliedSearch} />
                </>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default HomePage;
