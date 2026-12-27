function DestinationSuggestions({ locations, onSelect }) {
  return (
    <div className="nearbyLocation">
      {locations.map((hotel) => (
        <div
          className="locationItem"
          key={hotel.id}
          onClick={() => onSelect(hotel.id)}
        >
          <div className="locationItemDesc">
            <p className="name">{hotel.name}</p>
            <p className="location">{hotel.smart_location}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DestinationSuggestions;