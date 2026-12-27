import { formatNumber } from "../../utils/formatNumber";

function BookingCard({ hotel }) {
  const cancellationPolicies = {
    flexible: "منعطف",
    moderate: "متوسط",
    strict: "سخت‌گیرانه",
  };

  return (
    <div className="bookingCard">
      <p className="bookingLabel">قیمت اقامت</p>

      <div className="bookingPrice">
        <strong>{formatNumber(hotel.price)}</strong>
        <span>تومان / شب</span>
      </div>

      <div className="bookingDivider" />

      <div className="bookingInfo">
        <span>حداقل مدت اقامت</span>
        <strong>{formatNumber(hotel.minimum_nights)} شب</strong>
      </div>

      <div className="bookingInfo">
        <span>حداکثر مدت اقامت</span>
        <strong>{formatNumber(hotel.maximum_nights)} شب</strong>
      </div>

      <div className="bookingInfo">
        <span>سیاست لغو</span>
        <strong>
          {cancellationPolicies[hotel.cancellation_policy] ??
            "ثبت نشده"}
        </strong>
      </div>

      <button className="bookingButton" type="button" disabled>
        رزرو آنلاین به‌زودی
      </button>

      <p className="bookingNotice">
        اطلاعات و قیمت‌ها نمونه هستند و امکان رزرو واقعی وجود ندارد.
      </p>
    </div>
  );
}

export default BookingCard;