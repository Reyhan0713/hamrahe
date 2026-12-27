import {
  FaUser,
  FaBed,
  FaDoorOpen,
  FaShower,
} from "react-icons/fa";

import { formatNumber } from "../../utils/formatNumber";

function HotelOverview({ hotel }) {
  const specifications = [
    { icon: <FaUser />, label: "ظرفیت مهمان", value: hotel.accommodates },
    { icon: <FaBed />, label: "تعداد تخت", value: hotel.beds },
    { icon: <FaDoorOpen />, label: "تعداد اتاق خواب", value: hotel.bedrooms },
    { icon: <FaShower />, label: "سرویس بهداشتی", value: hotel.bathrooms },
  ];

  return (
    <section className="detailsSection">
      <h2>درباره این اقامتگاه</h2>

      {hotel.summary && <p className="hotelSummary">{hotel.summary}</p>}

      {hotel.description && (
        <p className="hotelDescription">{hotel.description}</p>
      )}

      <div className="hotelSpecifications">
        {specifications.map(({ icon, label, value }) =>
          value != null ? (
            <div className="specificationItem" key={label}>
              <span className="specificationIcon">{icon}</span>

              <div>
                <span className="specificationLabel">{label}</span>
                <strong>{formatNumber(value)}</strong>
              </div>
            </div>
          ) : null,
        )}
      </div>
    </section>
  );
}

export default HotelOverview;