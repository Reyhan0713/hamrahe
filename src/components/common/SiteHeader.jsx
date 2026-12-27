import { Link, useLocation } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import "./SiteHeader.css";
import SearchPanel from "../Search/SearchPanel";
import useFavorites from "../../context/useFavorites";

function SiteHeader({ hotels, onSearch }) {
  const { pathname } = useLocation();
  const { favorites } = useFavorites();

  const isHome = pathname === "/";

  return (
    <header
      className={`siteHeader ${isHome ? "siteHeaderHome" : "siteHeaderInner"}`}
    >
      <div className="siteHeaderContainer">
        <Link to="/" className="siteLogo">
          <img src="/images/cat-logo.webp" alt="MioChan" />
        </Link>

        {isHome && (
          <div className="homeSearchSlot">
            <SearchPanel hotels={hotels} onSearch={onSearch} />
          </div>
        )}

        <nav className="siteNavigation">
          <Link to="/favorites" className="favoritesLink">
            <span className="favoritesIcon">
              <FaRegHeart />
              {favorites.length > 0 && (
                <span className="favoritesBadge">{favorites.length}</span>
              )}
            </span>
            <span className="favoritesText">علاقه‌مندی‌ها</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
