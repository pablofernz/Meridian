"use client";
import { useState } from "react";
import style from "./search.module.scss";
import { AnimatePresence, motion } from "motion/react";
import DestinationModal from "./modals/destination/destinationModal";
import { IFlightData } from "../../interfaces/flightData";
import DateModal from "./modals/dates/dateModal";
export default function SearchComponent() {
  // {
  //   "origin": "BUE",            // Código IATA de origen (Buenos Aires)
  //   "destination": "NYC",       // Código IATA de destino (New York)
  //   "departure_date": "2025-08-15",
  //   "return_date": "2025-08-25",
  //   "adults": 1,                // Cantidad de pasajeros adultos
  //   "children": 0,
  //   "infants": 0,
  //   "travel_class": "economy",  // economy | business | first
  //   "currency": "USD",
  //   "locale": "en-US"
  // }

  const [flightData, setFlightData] = useState<IFlightData>({
    origin: "",
    destination: "",
    departure_date: "",
    departure_date_string: "",
    return_date: "",
    return_date_string: "",
    adults: 1,
  });

  const [airportSearchModalOpen, setAirportSearchModalOpen] = useState<{
    open: boolean;
    mode: "departure" | "arrival" | null;
  }>({
    open: true,
    mode: "departure",
  });

  const [dateModalOpen, setDateModalOpen] = useState<{
    open: boolean;
    mode: "depart" | "return" | null;
  }>({
    open: false,
    mode: null,
  });

  const [isOneWayTrip, setIsOneWayTrip] = useState<boolean>(false);

  //   const notFoundResults = {
  //   "status": true,
  //   "timestamp": 1753903062743,
  //   "data": {
  //     "context": {
  //       "status": "incomplete",
  //       "sessionId": "KLUv_WAuAB0HALZQMyKwqQMMAyQpHoABT5IyxaChtbi9pUwyyeml7BGxN5N-tR0BKQAqACkAzlnYPh9c73ub9YGgMLmMlVtrzD10-Rz81oWM3VEdp6u_A1KgRQNYGCi_-xZbz1HK-rq917bEnj8sKZUK6ICwUZZECplEJBLmnWdp2eNfx-TZ6AHo0rFSVtkIlkWAAYBh2-rSp9xtqN436j4L36nCdHKp7x4QAmkTWJrCsIqEYngrHT_Kl_-R23XhLztqWtv-VcPheCAap1h7c23uSXyuGdN5OykGAKyGdg4FA5C4Cvxa5ZKwhEID",
  //       "totalResults": 0
  //     },
  //     "messages": [],
  //     "filterStats": {
  //       "duration": {
  //         "min": 0,
  //         "max": 0,
  //         "multiCityMin": 0,
  //         "multiCityMax": 0
  //       },
  //       "total": 0,
  //       "hasCityOpenJaw": false,
  //       "multipleCarriers": {
  //         "minPrice": "",
  //         "rawMinPrice": null
  //       },
  //       "airports": [],
  //       "carriers": [],
  //       "stopPrices": {
  //         "direct": {
  //           "isPresent": false
  //         },
  //         "one": {
  //           "isPresent": false
  //         },
  //         "twoOrMore": {
  //           "isPresent": false
  //         }
  //       },
  //       "alliances": []
  //     },
  //     "flightsSessionId": "ec3c1ad3-cca6-43bf-8e1d-ed6777a3a651",
  //     "destinationImageUrl": "https://content.skyscnr.com/m/3719e8f4a5daf43d/original/Flights-Placeholder.jpg",
  //     "itineraries": []
  //   }
  // }

  return (
    <section className={style.searchComponent}>
      <AnimatePresence>
        {airportSearchModalOpen.open && (
          <DestinationModal
            close={() => setAirportSearchModalOpen({ open: false, mode: null })}
            mode={airportSearchModalOpen.mode}
            setFlightData={setFlightData}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {dateModalOpen.open && (
          <DateModal
            close={() => setDateModalOpen({ open: false, mode: null })}
            mode={dateModalOpen.mode}
            flightData={flightData}
            setFlightData={setFlightData}
          />
        )}
      </AnimatePresence>

      <div className={style.fromToContainer}>
        <button
          className={style.ubicationContainer}
          onClick={() =>
            setAirportSearchModalOpen({ open: true, mode: "departure" })
          }
        >
          <span>FROM</span>
          <p>{flightData.origin || "CHOSE AIRPORT"}</p>
        </button>

        <button className={style.invertButton}>
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="0"
            viewBox="0 0 24 24"
            height="35"
            width="35"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.99255 12.9841C4.44027 12.9841 3.99255 13.4318 3.99255 13.9841C3.99255 14.3415 4.18004 14.6551 4.46202 14.8319L7.14964 17.5195C7.54016 17.9101 8.17333 17.9101 8.56385 17.5195C8.95438 17.129 8.95438 16.4958 8.56385 16.1053L7.44263 14.9841H14.9926C15.5448 14.9841 15.9926 14.5364 15.9926 13.9841C15.9926 13.4318 15.5448 12.9841 14.9926 12.9841L5.042 12.9841C5.03288 12.984 5.02376 12.984 5.01464 12.9841H4.99255Z"
              fill="currentColor"
            ></path>
            <path
              d="M19.0074 11.0159C19.5597 11.0159 20.0074 10.5682 20.0074 10.0159C20.0074 9.6585 19.82 9.3449 19.538 9.16807L16.8504 6.48045C16.4598 6.08993 15.8267 6.08993 15.4361 6.48045C15.0456 6.87098 15.0456 7.50414 15.4361 7.89467L16.5574 9.01589L9.00745 9.01589C8.45516 9.01589 8.00745 9.46361 8.00745 10.0159C8.00745 10.5682 8.45516 11.0159 9.00745 11.0159L18.958 11.0159C18.9671 11.016 18.9762 11.016 18.9854 11.0159H19.0074Z"
              fill="currentColor"
            ></path>
          </svg>
        </button>

        <button
          className={style.ubicationContainer}
          onClick={() =>
            setAirportSearchModalOpen({ open: true, mode: "arrival" })
          }
        >
          <span>TO</span>
          <p>{flightData.destination || "CHOSE AIRPORT"}</p>
        </button>
      </div>

      <div className={style.conditions}>
        <div className={style.tripTypeContainer}>
          <button onClick={() => setIsOneWayTrip(false)}>
            {!isOneWayTrip && (
              <motion.span
                layoutId="tripTypeBackground"
                className={style.tripTypeBackground}
              />
            )}
            <span className={style.tripType}>ROUND TRIP</span>
          </button>
          <button
            onClick={() => {
              setIsOneWayTrip(true);
              setFlightData((prev) => ({ ...prev, return_date: "" }));
            }}
          >
            {isOneWayTrip && (
              <motion.span
                layoutId="tripTypeBackground"
                className={style.tripTypeBackground}
              />
            )}
            <span className={style.tripType}>ONE WAY</span>
          </button>
        </div>

        <button
          className={style.passagersContainer}
          onClick={() => {
            setFlightData((prev) => ({
              ...prev,
              adults: prev.adults >= 6 ? 1 : prev.adults + 1,
            }));
          }}
        >
          <span>{flightData.adults}</span>
          <p>PASSAGERS</p>
        </button>
      </div>

      <div className={style.dateContainer}>
        <button
          onClick={() => setDateModalOpen({ open: true, mode: "depart" })}
        >
          <span>DEPART</span>
          <p>{flightData.departure_date_string || "SELECT DATE"}</p>
        </button>

        <button
          style={{
            cursor: isOneWayTrip ? "default" : "pointer",
            pointerEvents: isOneWayTrip ? "none" : "auto",
          }}
          onClick={() => setDateModalOpen({ open: true, mode: "return" })}
        >
          <span>{isOneWayTrip && "NO "}RETURN</span>
          {!isOneWayTrip && <p>{flightData.return_date_string || "SELECT DATE"}</p>}
        </button>
      </div>

      <button
        className={style.searchButton}
        onClick={() => console.log(flightData)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          height="20"
          width="20"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
        SEARCH FLIGHTS
      </button>
    </section>
  );
}
