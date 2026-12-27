
import "./CitySelector.css";

const cityImages = {
  تهران: "/images/cities/tehran.webp",
  اصفهان: "/images/cities/isfahan.webp",
  شیراز: "/images/cities/shiraz.webp",
  مشهد: "/images/cities/mashhad.webp",
  رشت: "/images/cities/rasht.webp",
  کیش: "/images/cities/kish.webp",
};

function CitySelector({ cities, selectedCity, onSelectCity }) {
  return (
    <section className="citySelector">
      <div className="citySelectorHeader">
        <div>
          <h2>مقصد بعدی سفرت کجاست؟</h2>
          <p>شهر موردنظرت رو انتخاب کن و اقامتگاه‌ها رو ببین.</p>
        </div>
      </div>

      <div className="cityList">
        {cities.map((city) => (
          <button
            type="button"
            key={city}
            className={`cityCard ${
              selectedCity === city ? "active" : ""
            }`}
            onClick={() =>
              onSelectCity(selectedCity === city ? null : city)
            }
          >
            <img
              src={cityImages[city] || "/images/cities/default.jpg"}
              alt={city}
            />

            <span className="cityCardOverlay" />
            <span className="cityCardName">{city}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className={`allCitiesButton ${
          selectedCity === null ? "active" : ""
        }`}
        onClick={() => onSelectCity(null)}
      >
        نمایش همه شهرها
      </button>
    </section>
  );
}

export default CitySelector;
