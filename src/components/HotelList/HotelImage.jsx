import { useState } from "react";

function HotelImage({ hotel }) {
  const placeholder = "/images/hotel-placeholder.jpg";

  const [imageSrc, setImageSrc] = useState(
    `/images/hotels/${hotel.id}.webp`,
  );

  const handleImageError = () => {
    setImageSrc(placeholder);
  };

  return (
    <img
      className="hotelImage"
      src={imageSrc}
      alt={hotel.name}
      loading="lazy"
      decoding="async"
      onError={handleImageError}
    />
  );
}

export default HotelImage;