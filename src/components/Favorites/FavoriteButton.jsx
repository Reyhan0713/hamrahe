import { FaHeart, FaRegHeart } from "react-icons/fa";
import "./FavoriteButton.css";
import useFavorites from "../../context/useFavorites";

function FavoriteButton({ hotelId }) {
  const { favorites, dispatch } = useFavorites();

  const isFavorite = favorites.includes(String(hotelId));

  const handleToggle = () => {
    dispatch({
      type: "TOGGLE_FAVORITE",
      payload: String(hotelId),
    });
  };

  return (
    <button
      type="button"
      className={`favoriteButton ${isFavorite ? "isFavorite" : ""}`}
      onClick={handleToggle}
      aria-label={
        isFavorite
          ? "حذف از علاقه‌مندی‌ها"
          : "افزودن به علاقه‌مندی‌ها"
      }
      aria-pressed={isFavorite}
      title={
        isFavorite
          ? "حذف از علاقه‌مندی‌ها"
          : "افزودن به علاقه‌مندی‌ها"
      }
    >
      {isFavorite ? <FaHeart /> : <FaRegHeart />}
    </button>
  );
}

export default FavoriteButton;