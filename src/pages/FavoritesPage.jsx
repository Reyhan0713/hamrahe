import { Link } from "react-router-dom";

import "./FavoritesPage.css";
import HotelList from "../components/HotelList/HotelList";
import useFavorites from "../context/useFavorites";

function FavoritesPage({ hotels }) {
  const { favorites } = useFavorites();

  const favoriteHotels = hotels.filter((hotel) =>
    favorites.includes(String(hotel.id)),
  );

  return (
    <main className="favoritesPage" dir="rtl">
      <div className="favoritesContainer">
        <header className="favoritesHeader">
          <h1>هتل‌های موردعلاقه من</h1>
          <p>اقامتگاه‌هایی که برای سفرهای آینده نشان کرده‌ای.</p>
        </header>

        {favoriteHotels.length > 0 ? (
          <>
            <p className="favoritesCount">
              {favoriteHotels.length} هتل در لیست علاقه‌مندی‌ها
            </p>

            <HotelList hotels={favoriteHotels} />
          </>
        ) : (
          <div className="emptyFavorites">
            <span className="emptyFavoritesIcon">♡</span>

            <h2>هنوز هتلی ذخیره نکرده‌ای!</h2>

            <p>
              با زدن دکمه قلب روی کارت هتل‌ها، اقامتگاه‌های موردعلاقه‌ات رو
              اینجا جمع کن.
            </p>

            <Link to="/" className="exploreHotelsBtn">
              دیدن هتل‌ها
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default FavoritesPage;
