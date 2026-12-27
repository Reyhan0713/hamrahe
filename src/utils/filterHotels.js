import normalizeText from "./normalizeText";

function getStayNights(dateRange) {
  const startDate = dateRange?.[0]?.startDate;
  const endDate = dateRange?.[0]?.endDate;

  if (!startDate || !endDate) return null;

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime())
  ) {
    return null;
  }

  // محاسبه بر اساس روز تقویمی، بدون مشکل تغییر ساعت تابستانی
  const startDay = Date.UTC(
    start.getFullYear(),
    start.getMonth(),
    start.getDate(),
  );

  const endDay = Date.UTC(
    end.getFullYear(),
    end.getMonth(),
    end.getDate(),
  );

  const nights = (endDay - startDay) / (1000 * 60 * 60 * 24);

  return nights > 0 ? nights : null;
}

function filterHotels(
  hotels,
  {
    selectedCity,
    appliedSearch,
    priceRange,
    minRating,
    selectedAmenities,
  },
) {
  const searchText = normalizeText(appliedSearch?.destination);

  const guestCount =
    Number(appliedSearch?.options?.adult ?? 1) +
    Number(appliedSearch?.options?.children ?? 0);

  const stayNights = getStayNights(appliedSearch?.date);

  return hotels.filter((hotel) => {
    const matchesCity = !selectedCity || hotel.city === selectedCity;

    const matchesSearch =
      !searchText ||
      normalizeText(hotel.name).includes(searchText) ||
      normalizeText(hotel.smart_location).includes(searchText);

    const price = Number(hotel.price);
    const matchesPrice =
      price >= priceRange.min && price <= priceRange.max;

    const rating = Number(hotel.review_scores_rating);
    const matchesRating = rating >= minRating;

    const hotelAmenities = hotel.amenities ?? [];
    const matchesAmenities = selectedAmenities.every((amenity) =>
      hotelAmenities.includes(amenity),
    );

    const capacity =
      hotel.accommodates == null ? null : Number(hotel.accommodates);

    const matchesGuests =
      capacity === null ||
      !Number.isFinite(capacity) ||
      capacity >= guestCount;

    const minNights =
      hotel.minimum_nights == null
        ? null
        : Number(hotel.minimum_nights);

    const maxNights =
      hotel.maximum_nights == null
        ? null
        : Number(hotel.maximum_nights);

    const matchesStayDuration =
      stayNights === null ||
      ((minNights === null ||
        !Number.isFinite(minNights) ||
        stayNights >= minNights) &&
        (maxNights === null ||
          !Number.isFinite(maxNights) ||
          stayNights <= maxNights));

    return (
      matchesCity &&
      matchesSearch &&
      matchesPrice &&
      matchesRating &&
      matchesAmenities &&
      matchesGuests &&
      matchesStayDuration
    );
  });
}

export default filterHotels;