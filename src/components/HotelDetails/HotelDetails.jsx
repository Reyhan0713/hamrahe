
import { Link, useParams } from "react-router-dom";
import { formatNumber } from "../../utils/formatNumber";

import HotelImage from "../HotelList/HotelImage";
import HotelOverview from "./HotelOverview";
import HotelAmenities from "./HotelAmenities";
import HotelLocation from "./HotelLocation";
import BookingCard from "./BookingCard";

import "./HotelDetails.css";
import FavoriteButton from "../Favorites/FavoriteButton";

function HotelDetails({ hotels, isLoading, error }) {
  const { id } = useParams();

  if (isLoading) {
    return <p className="detailsMessage">در حال دریافت اطلاعات هتل...</p>;
  }

  if (error) {
    return (
      <main className="hotelDetailsPage">
        <p className="detailsMessage errorMessage">
          دریافت اطلاعات هتل با مشکل مواجه شد!
        </p>
        <Link to="/" className="backToHome">
          بازگشت به صفحه اصلی
        </Link>
      </main>
    );
  }

  const hotel = hotels.find((item) => String(item.id) === id);

  if (!hotel) {
    return (
      <main className="hotelDetailsPage">
        <p className="detailsMessage">هتل موردنظر پیدا نشد.</p>
        <Link to="/" className="backToHome">
          بازگشت به صفحه اصلی
        </Link>
      </main>
    );
  }

  const rating = Number(hotel.review_scores_rating);

  return (
    <main className="hotelDetailsPage" dir="rtl">
      <div className="detailsContainer">
        <Link to="/" className="backToHome">
          <span>→</span>
          بازگشت به هتل‌ها
        </Link>

        <header className="detailsHeader">
          <div>
            <div className="detailsTitleRow">
              <h1>{hotel.name}</h1>
              <FavoriteButton hotelId={hotel.id} />
            </div>
            <p className="detailsLocation">
              <span>⌖</span>
              {hotel.smart_location}
            </p>
          </div>

          {hotel.review_scores_rating != null && (
            <div className="detailsRating">
              <span>★</span>
              <strong>
                {formatNumber(rating / 10, {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}
              </strong>
              <span className="ratingReviews">
                ({formatNumber(hotel.number_of_reviews)} دیدگاه)
              </span>
            </div>
          )}
        </header>

        <div className="detailsHeroImage">
          <HotelImage hotel={hotel} />
        </div>

        <div className="detailsLayout">
          <div className="detailsMain">
            <HotelOverview hotel={hotel} />
            <HotelAmenities amenities={hotel.amenities ?? []} />
            <HotelLocation hotel={hotel} />
          </div>

          <aside className="detailsSidebar">
            <BookingCard hotel={hotel} />
          </aside>
        </div>
      </div>
    </main>
  );
}

export default HotelDetails;
