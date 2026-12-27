import { useState } from "react";
import { formatNumber } from "../../utils/formatNumber";
import "./FilterPanel.css";

function FilterPanel({
  minPrice,
  maxPrice,
  priceRange,
  onPriceChange,
  minRating,
  onRatingChange,
  amenities,
  selectedAmenities,
  onAmenityChange,
  onReset,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside className="filterPanel" dir="rtl">
      <div className="filterHeader">
        <h3>فیلتر هتل‌ها</h3>

        <button
          type="button"
          className="filterToggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          {isOpen ? "بستن فیلترها −" : "نمایش فیلترها +"}
        </button>

        <button
          type="button"
          className="filterReset"
          onClick={onReset}
        >
          حذف فیلترها
        </button>
      </div>

      <div className={`filterContent ${isOpen ? "isOpen" : ""}`}>
        <section className="filterGroup">
  <h4>محدوده قیمت هر شب</h4>

  <div className="priceRangeLabels">
    <span>
      حداقل: {formatNumber(priceRange.min)} تومان
    </span>

    <span>
      حداکثر: {formatNumber(priceRange.max)} تومان
    </span>
  </div>

  <div
    className="priceSlider"
    style={{
      "--min-percent": `${
        ((priceRange.min - minPrice) / (maxPrice - minPrice)) * 100
      }%`,
      "--max-percent": `${
        ((priceRange.max - minPrice) / (maxPrice - minPrice)) * 100
      }%`,
    }}
  >
    <input
      type="range"
      min={minPrice}
      max={maxPrice}
      step="100000"
      value={priceRange.min}
      onChange={(e) =>
        onPriceChange({
          ...priceRange,
          min: Math.min(
            Number(e.target.value),
            priceRange.max,
          ),
        })
      }
    />

    <input
      type="range"
      min={minPrice}
      max={maxPrice}
      step="100000"
      value={priceRange.max}
      onChange={(e) =>
        onPriceChange({
          ...priceRange,
          max: Math.max(
            Number(e.target.value),
            priceRange.min,
          ),
        })
      }
    />
  </div>
</section>

        <section className="filterGroup">
          <h4>حداقل امتیاز</h4>

          <select
            value={minRating}
            onChange={(e) =>
              onRatingChange(Number(e.target.value))
            }
          >
            <option value="0">همه امتیازها</option>
            <option value="70">۷ به بالا</option>
            <option value="80">۸ به بالا</option>
            <option value="90">۹ به بالا</option>
          </select>
        </section>

        <section className="filterGroup">
          <h4>امکانات هتل</h4>

          <div className="amenitiesList">
            {amenities.map((amenity) => (
              <label key={amenity}>
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(amenity)}
                  onChange={() => onAmenityChange(amenity)}
                />
                {amenity}
              </label>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}

export default FilterPanel;