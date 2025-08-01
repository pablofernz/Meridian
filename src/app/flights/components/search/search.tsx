/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Dispatch, SetStateAction, useState } from "react";
import style from "./search.module.scss";
import { AnimatePresence, motion } from "motion/react";
import DestinationModal from "./modals/destination/destinationModal";
import { IFlightData } from "../../interfaces/flightData";
import DateModal from "./modals/dates/dateModal";
import axios from "axios";
import { validateFlightData } from "./handlers/flightDataValidator";
import { toast } from "react-toastify";
import useViewportWidth from "../../handlers/useViewportWidth";
import InfinityLoader from "../loader/loader";

interface SearchComoponentProps {
  setAvailableFlights: Dispatch<SetStateAction<any[] | null>>;
}

/**
 * SearchComponent allows users to search and select an airport
 * for either departure or arrival. It fetches airport data based on user
 * query and displays the results in a modal. Users can select an airport
 * from the results to update the flight data with the selected airport
 * information.
 *
 * Props:
 * - setAvailableFlights: Function to update the available flights data state.
 *
 * State:
 * - flightData: The current flight data state.
 * - tooManyRequestError: If there is an error due to too many requests.
 * - airportSearchModalOpen: Whether the airport search modal is open.
 * - dateModalOpen: Whether the date modal is open.
 * - isOneWayTrip: Whether the trip is one way or not.
 * - fetchStatus: The status of the flights data fetch operation.
 * - error: Any error that occurs while fetching the flights data.
 *
 * Effects:
 * - Uses `useOutsideClick` to close the modal when clicking outside of it.
 *
 * Returns:
 * - A portal rendering the modal with search input and airport results.
 */

export default function SearchComponent({
  setAvailableFlights,
}: SearchComoponentProps) {
  const viewportWidth = useViewportWidth();
  const [flightData, setFlightData] = useState<IFlightData>({
    origin: {
      string: "",
      skyID: "",
      entityID: "",
    },
    destination: {
      string: "",
      skyID: "",
      entityID: "",
    },
    date: "",
    date_string: "",
    return_date: "",
    return_date_string: "",
  });
  const [tooManyRequestError, setTooManyRequestError] = useState(false);

  const [airportSearchModalOpen, setAirportSearchModalOpen] = useState<{
    open: boolean;
    mode: "departure" | "arrival" | null;
  }>({
    open: false,
    mode: null,
  });

  const [dateModalOpen, setDateModalOpen] = useState<{
    open: boolean;
    mode: "depart" | "return" | null;
  }>({
    open: false,
    mode: null,
  });

  const [isOneWayTrip, setIsOneWayTrip] = useState<boolean>(false);
  const [fetchStatus, setFetchStatus] = useState<"notFetched" | "fetching">(
    "notFetched"
  );

  const [error, setErrors] = useState<string | null>(null);

  const searchFlightsHandler = async () => {
    const errors = validateFlightData(flightData, isOneWayTrip);

    if (errors) {
      toast.error(error);
      return setErrors(errors);
    }

    setFetchStatus("fetching");
    const options = {
      method: "GET",
      url: "https://sky-scrapper.p.rapidapi.com/api/v2/flights/searchFlights",
      params: {
        originSkyId: flightData.origin.skyID,
        destinationSkyId: flightData.destination.skyID,
        originEntityId: flightData.origin.entityID,
        destinationEntityId: flightData.destination.entityID,
        cabinClass: "economy",
        date: flightData.date,
        sortBy: "best",
        currency: "USD",
        sessionId:
          "KLUv_WAwAAUHACaRMx-ASxvb0TCJHWKrbSFJzWOxqqTtzSXyDwQ6tEMRvGJ9KgArACoAuLyK7pLhsmuJnYYoLAPn0fes_iX3UP3T6OuK7Lmh_6_nfgRaIEYDYBoog9X5dGnn68aYanatKlO_1Y9yTwNCIGwWJhGAsCISSmUyWHb3XFV61_D1cYq_yvFfyl0psxEwDDDwV-aaKvdiyFI5On8UX1NFXkcd3oZACbSaANPQEgvFcthXTtqU3njxVzam5Cg6TRn-Ps31sOPxgCSa1rk4NbfNGXPbsZ8OBACcQz2uQcMbNlzgTEkB",
        ...(flightData.return_date && { returnDate: flightData.return_date }),
      },
      headers: {
        "x-rapidapi-key": process.env.NEXT_PUBLIC_API_KEY,
        "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
      },
    };
    console.log(options);

    try {
      const response = await axios.request(options);
      console.log(response);

      if (response.data.data.itineraries.length > 0) {
        setFetchStatus("notFetched");

        const filteredDataFlights = response.data.data.itineraries.map(
          (flight: {
            legs: any[];
            id: any;
            price: { raw: any; formatted: any };
            tags: any;
          }) => {
            const leg = flight.legs[0];

            return {
              id: flight.id,
              price: {
                value: flight.price.raw,
                formatted: flight.price.formatted,
              },
              departure: {
                airportCode: leg.origin.displayCode,
                city: leg.origin.city,
                name: leg.origin.name,
                dateTime: leg.departure,
              },
              arrival: {
                airportCode: leg.destination.displayCode,
                city: leg.destination.city,
                name: leg.destination.name,
                dateTime: leg.arrival,
              },
              durationMinutes: leg.durationInMinutes,
              stops: leg.stopCount,
              airline: {
                name: leg.carriers.marketing[0]?.name || "Unknown airline",
                logo: leg.carriers.marketing[0]?.logoUrl || "",
              },
              flightNumber: leg.segments[0]?.flightNumber || "",
              tags: flight.tags,
            };
          }
        );

        setAvailableFlights(filteredDataFlights);
      } else {
        setFetchStatus("notFetched");
        setAvailableFlights([]);
      }
    } catch (error) {
      console.error(error);

      if (axios.isAxiosError(error) && error.response?.status === 429) {
        setTooManyRequestError(true);
      }
    }
  };

  const invertDestinations = () => {
    setFlightData((prev) => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }));
  };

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
          <p>
            {(viewportWidth < 800
              ? flightData.origin.skyID
              : flightData.origin.string) || "CHOSE AIRPORT"}
          </p>
        </button>

        <button className={style.invertButton} onClick={invertDestinations}>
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
          <p>
            {(viewportWidth < 800
              ? flightData.destination.skyID
              : flightData.destination.string) || "CHOSE AIRPORT"}
          </p>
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
      </div>

      <div className={style.dateContainer}>
        <button
          onClick={() => setDateModalOpen({ open: true, mode: "depart" })}
        >
          <span>DEPART</span>
          <p>{flightData.date_string || "SELECT DATE"}</p>
        </button>

        <button
          style={{
            cursor: isOneWayTrip ? "default" : "pointer",
            pointerEvents: isOneWayTrip ? "none" : "auto",
          }}
          onClick={() => setDateModalOpen({ open: true, mode: "return" })}
        >
          <span>{isOneWayTrip && "NO "}RETURN</span>
          {!isOneWayTrip && (
            <p>{flightData.return_date_string || "SELECT DATE"}</p>
          )}
        </button>
      </div>

      <button
        className={style.searchButton}
        onClick={searchFlightsHandler}
        disabled={tooManyRequestError || fetchStatus === "fetching"}
      >
        {tooManyRequestError ? (
          <p>Try later (E429)</p>
        ) : fetchStatus === "notFetched" ? (
          <>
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
          </>
        ) : (
          <>
            <InfinityLoader scale="1" color="rgb(247, 247, 242)" />
          </>
        )}
      </button>
    </section>
  );
}
