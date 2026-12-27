import { Link } from "react-router-dom";
import HotelImage from "./HotelImage";
import { formatNumber } from "../../utils/formatNumber";
import FavoriteButton from "../Favorites/FavoriteButton";
import "./HotelList.css";

function HotelList({ hotels, search }) {
  if (hotels.length === 0) {
    return <p className="emptyResults">نتیجه‌ای پیدا نشد.</p>;
  }

  const startDate = search?.date?.[0]?.startDate;
  const endDate = search?.date?.[0]?.endDate;

  const stayNights =
    startDate && endDate
      ? Math.round(
          (Date.UTC(
            endDate.getFullYear(),
            endDate.getMonth(),
            endDate.getDate(),
          ) -
            Date.UTC(
              startDate.getFullYear(),
              startDate.getMonth(),
              startDate.getDate(),
            )) /
            (1000 * 60 * 60 * 24),
        )
      : 0;

  const hasValidStay = stayNights > 0;

  return (
    <div className="hotelList">
      {hotels.map((hotel) => {
        const rating = hotel.review_scores_rating;
        const hotelAmenities = hotel.amenities ?? [];
        const visibleAmenities = hotelAmenities.slice(0, 3);
        const remainingAmenities = hotelAmenities.length - 3;

        return (
          <article className="hotelCard" key={hotel.id}>
            <div className="hotelCardImage">
              <HotelImage hotel={hotel} />

              <div className="hotelCardFavorite">
                <FavoriteButton hotelId={hotel.id} />
              </div>
            </div>

            <div className="hotelInfo">
              <div className="hotelMainInfo">
                <div className="hotelTitle">
                  <h3>{hotel.name}</h3>

                  {rating != null && (
                    <span className="hotelRating">
                      ★{" "}
                      {formatNumber(rating / 10, {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1,
                      })}
                    </span>
                  )}
                </div>

                <p className="hotelLocation">
                  <span>⌖</span>
                  {hotel.smart_location}
                </p>

                <p className="hotelDetails">
                  {formatNumber(hotel.accommodates)} مهمان
                  <span>·</span>
                  {formatNumber(hotel.beds)} تخت
                </p>

                {visibleAmenities.length > 0 && (
                  <div className="hotelAmenities">
                    {visibleAmenities.map((amenity) => (
                      <span className="amenityTag" key={amenity}>
                        {amenity}
                      </span>
                    ))}

                    {remainingAmenities > 0 && (
                      <span className="amenityMore">
                        +{formatNumber(remainingAmenities)}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="hotelFooter">
                <div className="hotelPriceInfo">
                  

                  <div className="hotelPriceWrapper">
                    <p className="hotelPrice">
                      {formatNumber(hotel.price)}
                      <span> تومان / شب</span>
                    </p>

                    {hasValidStay && (
                      <div className="hotelTotalPrice">
                        <span>مجموع {formatNumber(stayNights)} شب:</span>

                        <strong>
                          {formatNumber(Number(hotel.price) * stayNights)}
                          <span> تومان</span>
                        </strong>
                      </div>
                    )}
                  </div>

                  {hotel.number_of_reviews > 0 && (
                    <p className="hotelReviews">
                      {formatNumber(hotel.number_of_reviews)} دیدگاه
                    </p>
                  )}
                </div>

                <Link to={`/hotels/${hotel.id}`} className="hotelDetailsBtn">
                  مشاهده جزئیات
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default HotelList;
