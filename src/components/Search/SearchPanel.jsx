import { MdLocationOn } from "react-icons/md";
import { HiCalendar, HiMinus, HiPlus, HiSearch, HiUsers } from "react-icons/hi";
import { useState, useCallback } from "react";
import useOutsideClick from "../../hooks/useOutsideClick";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import DestinationSuggestions from "./DestinationSuggestions";
import { formatNumber } from "../../utils/formatNumber";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import "./SearchPanel.css";
import normalizeText from "../../utils/normalizeText";

const initialOptions = {
  adult: 1,
};
const minOptions = {
  adult: 1,
};
const maxOptions = {
  adult: 10,
};
function SearchPanel({ hotels, onSearch }) {
  const [destination, setDestination] = useState("");
  const [openOptions, setOpenOptions] = useState(false);
  const [options, setOptions] = useState(initialOptions);
  const [openDate, setOpenDate] = useState(false);
  const [date, setDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [openLocations, setOpenLocations] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const closeDate = useCallback(() => {
    setOpenDate(false);
  }, []);

  const dateRef = useOutsideClick(closeDate);

  const closeOptions = useCallback(() => {
    setOpenOptions(false);
  }, []);

  const closeLocations = useCallback(() => {
    setOpenLocations(false);
  }, []);

  const locationRef = useOutsideClick(closeLocations);

  const guestOptionsRef = useOutsideClick(closeOptions);

  const handleOptions = (name, amount) => {
    setOptions((prev) => {
      const next = Math.min(
        Math.max(prev[name] + amount, minOptions[name]),
        maxOptions[name],
      );
      return {
        ...prev,
        [name]: next,
      };
    });
  };

  const filteredHotels = destination.trim()
    ? hotels
        .filter((hotel) => {
          const searchText = normalizeText(destination);

          return (
            normalizeText(hotel.name).includes(searchText) ||
            normalizeText(hotel.smart_location).includes(searchText)
          );
        })
        .slice(0, 5)
    : [];

  const handleSelectHotel = (id) => {
    const selectedHotel = hotels.find((hotel) => hotel.id === id);

    if (!selectedHotel) return;

    setDestination(selectedHotel.name);
    setOpenLocations(false);
  };

  const handleSearch = () => {
    onSearch({ destination, date, options });

    setOpenLocations(false);
    setOpenDate(false);
    setOpenOptions(false);
  };

  return (
    <div className="searchPanel">
      {/* فقط در موبایل نمایش داده می‌شود */}
      <button
        type="button"
        className="mobileSearchToggle"
        onClick={() => setIsSearchExpanded((prev) => !prev)}
        aria-expanded={isSearchExpanded}
      >
        <span className="mobileSearchToggleText">
          <HiSearch />
          جستجوی اقامتگاه
        </span>
        {isSearchExpanded ? <HiMinus /> : <HiPlus />}
      </button>

      <div
        className={`headerSearch ${
          isSearchExpanded ? "headerSearchExpanded" : ""
        }`}
      >
        <div className="headerSearchItem destinationItem">
          <MdLocationOn className="headerIcon locationIcon" />

          <div className="destinationSearch" ref={locationRef}>
            <input
              type="text"
              className="searchControl"
              name="destination"
              placeholder="جستجوی مقصد..."
              value={destination}
              onChange={(event) => {
                setDestination(event.target.value);
                setOpenLocations(true);
              }}
              onFocus={() => setOpenLocations(true)}
            />

            {openLocations && filteredHotels.length > 0 && (
              <DestinationSuggestions
                locations={filteredHotels}
                onSelect={handleSelectHotel}
              />
            )}
          </div>
        </div>

        {/* Date */}
        <div className="headerSearchItem dateItem" ref={dateRef}>
          <HiCalendar className="headerIcon dateIcon" />

          <DatePicker
            range
            value={[date[0].startDate, date[0].endDate]}
            onChange={(selectedDates) => {
              if (selectedDates.length === 2) {
                setDate([
                  {
                    startDate: selectedDates[0].toDate(),
                    endDate: selectedDates[1].toDate(),
                    key: "selection",
                  },
                ]);
                setOpenDate(false);
              }
            }}
            open={openDate}
            onClose={() => setOpenDate(false)}
            calendar={persian}
            locale={persian_fa}
            format="YYYY/MM/DD"
            calendarPosition="bottom-right"
            onClick={() => setOpenDate(true)}
            numberOfMonths={1}
            showOtherDays
          />
        </div>

        {/* Guests */}
        <div className="headerSearchItem guestItem" ref={guestOptionsRef}>
          <HiUsers className="headerIcon guestIcon" />
          <div
            className="searchControl optionsDropDown"
            onClick={() => setOpenOptions(!openOptions)}
          >
            {`${formatNumber(options.adult)} مهمان`}
          </div>

          {openOptions && (
            <GuestOptions
              options={options}
              handleOptions={handleOptions}
              minOptions={minOptions}
              maxOptions={maxOptions}
            />
          )}
        </div>

        {/* Search button */}
        <div className="headerSearchItem searchButtonItem">
          <button
            className="headerSearchBtn"
            onClick={() => {
              handleSearch();
              setIsSearchExpanded(false);
            }}
          >
            <HiSearch />
            جستجو
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchPanel;

function GuestOptions({ options, handleOptions, minOptions, maxOptions }) {
  return (
    <div className="guestOptions">
      <div className="guestOptionItem">
        <div className="optionText">تعداد بزرگسالان</div>

        <div className="optionCounter">
          <button
            className="optionCounterBtn"
            onClick={() => handleOptions("adult", -1)}
            disabled={options.adult <= minOptions.adult}
          >
            <HiMinus />
          </button>

          <span className="optionCounterNumber">
            {formatNumber(options.adult)}
          </span>

          <button
            className="optionCounterBtn"
            onClick={() => handleOptions("adult", 1)}
            disabled={options.adult >= maxOptions.adult}
          >
            <HiPlus />
          </button>
        </div>
      </div>
    </div>
  );
}
