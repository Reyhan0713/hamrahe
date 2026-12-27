import {
  FaWifi,
  FaParking,
  FaSwimmingPool,
  FaUtensils,
  FaCoffee,
  FaCheck,
} from "react-icons/fa";

const amenityIcons = {
  "Wi-Fi": <FaWifi />,
  پارکینگ: <FaParking />,
  استخر: <FaSwimmingPool />,
  رستوران: <FaUtensils />,
  صبحانه: <FaCoffee />,
};

function HotelAmenities({ amenities }) {
  return (
    <section className="detailsSection">
      <h2>امکانات و خدمات</h2>

      {amenities.length > 0 ? (
        <div className="detailsAmenities">
          {amenities.map((amenity) => (
            <div className="detailsAmenity" key={amenity}>
              <span>{amenityIcons[amenity] ?? <FaCheck />}</span>
              {amenity}
            </div>
          ))}
        </div>
      ) : (
        <p className="mutedText">اطلاعاتی درباره امکانات ثبت نشده است.</p>
      )}
    </section>
  );
}

export default HotelAmenities;