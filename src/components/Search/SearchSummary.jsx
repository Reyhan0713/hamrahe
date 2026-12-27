
import {
  FaMapMarkerAlt,
  FaSignInAlt,
  FaSignOutAlt,
  FaUsers,
} from "react-icons/fa";

import { formatNumber } from "../../utils/formatNumber";
import "./SearchSummary.css";

function formatPersianDate(date) {
  if (!date) return "";

  return new Intl.DateTimeFormat("fa-IR", {
    day: "numeric",
    month: "long",
  }).format(new Date(date));
}

function SearchSummary({ search, resultCount }) {
  if (!search) return null;

  const startDate = search.date?.[0]?.startDate;
  const endDate = search.date?.[0]?.endDate;

  const guestCount =
    Number(search.options?.adult ?? 1) +
    Number(search.options?.children ?? 0);

  return (
    <section className="searchSummary">
      <div className="searchSummaryHeader">
        <h2>نتایج جست‌وجوی شما</h2>
        <span>
          {formatNumber(resultCount)} هتل پیدا شد
        </span>
      </div>

      <div className="searchSummaryDetails">
        {search.destination && (
          <div className="summaryItem">
            <FaMapMarkerAlt className="summaryIcon" />
            <span>{search.destination}</span>
          </div>
        )}

        {startDate && (
          <div className="summaryItem">
            <FaSignInAlt className="summaryIcon" />
            <span>
              ورود: {formatPersianDate(startDate)}
            </span>
          </div>
        )}

        {endDate && (
          <div className="summaryItem">
            <FaSignOutAlt className="summaryIcon" />
            <span>
              خروج: {formatPersianDate(endDate)}
            </span>
          </div>
        )}

        <div className="summaryItem">
          <FaUsers className="summaryIcon" />
          <span>{formatNumber(guestCount)} مهمان</span>
        </div>
      </div>
    </section>
  );
}

export default SearchSummary;
