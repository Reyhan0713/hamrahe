import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const hotelMarkerIcon = L.divIcon({
  className: "hotelDetailsMarker",
  html: '<div class="hotelMarkerPin"></div>',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

function HotelLocation({ hotel }) {
  const latitude = Number(hotel.latitude);
  const longitude = Number(hotel.longitude);

  const hasCoordinates =
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude !== 0 &&
    longitude !== 0;

  return (
    <section className="detailsSection">
      <h2>موقعیت مکانی</h2>

      <p className="hotelAddress">{hotel.smart_location || hotel.street}</p>

      {hasCoordinates ? (
        <>
          <div className="detailsMap">
            <MapContainer
              center={[latitude, longitude]}
              zoom={15}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={[latitude, longitude]} icon={hotelMarkerIcon}>
                <Popup>{hotel.name}</Popup>
              </Marker>
            </MapContainer>
          </div>

          <a
            className="externalMapLink"
            href={`https://www.google.com/maps?q=${latitude},${longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            مشاهده موقعیت در نقشه گوگل ↗
          </a>
        </>
      ) : (
        <p className="mutedText">مختصات این هتل ثبت نشده است.</p>
      )}
    </section>
  );
}

export default HotelLocation;
