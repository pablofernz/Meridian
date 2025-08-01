"use client";
import ReactDOM from "react-dom";
import style from "./destinationModal.module.scss";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { useOutsideClick } from "@/app/flights/handlers/outsideClick";
import { IAirportData, IFlightData } from "@/app/flights/interfaces/flightData";
import Image from "next/image";
import axios from "axios";
import { AxiosResponse } from "axios";
import InfinityLoader from "../../../loader/loader";

// const results = [
//   {
//     name: "New York",
//     city: "New York",
//     country: "New York",
//     iataCode: "NYCA",
//     entityID: "27537542",
//   },
//   {
//     name: "New York Newark",
//     city: "New York Newark",
//     country: "New York",
//     iataCode: "EWR",
//     entityID: "95565059",
//   },
//   {
//     name: "New York John F. Kennedy",
//     city: "New York John F. Kennedy",
//     country: "New York",
//     iataCode: "JFK",
//     entityID: "95565058",
//   },
//   {
//     name: "New York LaGuardia",
//     city: "New York LaGuardia",
//     country: "New York",
//     iataCode: "LGA",
//     entityID: "95565057",
//   },
//   {
//     name: "Stewart International",
//     city: "Stewart International",
//     country: "New York",
//     iataCode: "SWF",
//     entityID: "95566280",
//   },
//   {
//     name: "Newcastle",
//     city: "Newcastle",
//     country: "Newcastle",
//     iataCode: "NCL",
//     entityID: "95674044",
//   },
//   {
//     name: "Newquay",
//     city: "Newquay",
//     country: "Newquay",
//     iataCode: "NQY",
//     entityID: "95673963",
//   },
//   {
//     name: "New Zealand",
//     city: "New Zealand",
//     country: "New Zealand",
//     iataCode: "NZ",
//     entityID: "29475342",
//   },
// ];

// Define the props for the DestinationModal component
/**
 * DestinationModal component allows users to search and select an airport
 * for either departure or arrival. It fetches airport data based on user
 * query and displays the results in a modal. Users can select an airport
 * from the results to update the flight data with the selected airport
 * information.
 *
 * Props:
 * - close: Function to close the modal.
 * - mode: Determines if the modal is for selecting departure or arrival airport.
 * - setFlightData: Function to update flight data state with selected airport info.
 *
 * State:
 * - query: The search query input by the user.
 * - fetchStatus: The current status of the airport data fetch operation.
 * - airports: List of airports matching the search query.
 *
 * Effects:
 * - Uses `useOutsideClick` to close the modal when clicking outside of it.
 *
 * Returns:
 * - A portal rendering the modal with search input and airport results.
 */

interface DestinationModalProps {
  close: () => void;
  mode: "departure" | "arrival" | null;
  setFlightData: React.Dispatch<React.SetStateAction<IFlightData>>;
}

export default function DestinationModal({
  close,
  mode,
  setFlightData,
}: DestinationModalProps) {
  const [query, setQuery] = useState("");
  const [fetchStatus, setFetchStatus] = useState<
    "notFetched" | "fetching" | "found" | "notFound"
  >("notFetched");
  const [airports, setAirports] = useState<IAirportData[]>([]);
  const modal = useRef<HTMLDivElement | null>(null);

  useOutsideClick(modal, close);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    if (!value.trim()) {
      setAirports([]);
      setFetchStatus("notFetched");
    }
  };

  const fetchFlights = async () => {
    if (!query.trim()) return;

    setFetchStatus("fetching");
    try {
      const response: AxiosResponse = await axios.get(
        "https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchAirport",
        {
          params: { query, locale: "en-US" },
          headers: {
            "x-rapidapi-key": process.env.NEXT_PUBLIC_API_KEY,
            "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
          },
        }
      );

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const airportsData = response.data.data.map((airport: any) => ({
        name: airport.presentation.title,
        city: airport.navigation.localizedName,
        country: airport.navigation.relevantHotelParams.localizedName,
        iataCode: airport.navigation.relevantFlightParams.skyId,
        entityID: airport.navigation.entityId,
      }));

      setAirports(airportsData.length > 0 ? airportsData : []);
      setFetchStatus(airportsData.length > 0 ? "found" : "notFound");
    } catch (error) {
      console.error(error);
      setFetchStatus("notFound");
    }
  };

  const handleAirportSelect = (airport: IAirportData) => {
    setFlightData((prev) => ({
      ...prev,
      [mode === "departure" ? "origin" : "destination"]: {
        string: `${airport.city}, ${airport.iataCode}`,
        skyID: airport.iataCode,
        entityID: airport.entityID,
      },
    }));
    close();
  };

  if (typeof document === "undefined") return null;

  return ReactDOM.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { delay: 0.5 } }}
      className={style.container}
    >
      <motion.div
        initial={{ y: "50vh", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ opacity: 1, y: "50vh" }}
        transition={{ duration: 1, ease: "anticipate" }}
        className={style.modal}
        ref={modal}
      >
        <header>
          <input
            onChange={handleChange}
            value={query}
            type="text"
            placeholder={
              mode === "departure"
                ? "Where will you depart from?"
                : "Where are you flying to?"
            }
            onKeyDown={(e) => e.key === "Enter" && fetchFlights()}
          />
          <button
            disabled={!query.trim()}
            style={{ cursor: !query.trim() ? "default" : "pointer" }}
            onClick={fetchFlights}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="3"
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
          </button>
        </header>

        <div>
          {airports.length > 0 ? (
            airports.map((airport) => (
              <button
                key={airport.iataCode}
                className={style.airportContainer}
                onClick={() => handleAirportSelect(airport)}
              >
                <div className={style.icon}>
                  {mode === "departure" ? (
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 640 512"
                      height="25px"
                      width="25px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M624 448H16c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h608c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zM80.55 341.27c6.28 6.84 15.1 10.72 24.33 10.71l130.54-.18a65.62 65.62 0 0 0 29.64-7.12l290.96-147.65c26.74-13.57 50.71-32.94 67.02-58.31 18.31-28.48 20.3-49.09 13.07-63.65-7.21-14.57-24.74-25.27-58.25-27.45-29.85-1.94-59.54 5.92-86.28 19.48l-98.51 49.99-218.7-82.06a17.799 17.799 0 0 0-18-1.11L90.62 67.29c-10.67 5.41-13.25 19.65-5.17 28.53l156.22 98.1-103.21 52.38-72.35-36.47a17.804 17.804 0 0 0-16.07.02L9.91 230.22c-10.44 5.3-13.19 19.12-5.57 28.08l76.21 82.97z"></path>
                    </svg>
                  ) : (
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 640 512"
                      height="25px"
                      width="25px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M624 448H16c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h608c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zM44.81 205.66l88.74 80a62.607 62.607 0 0 0 25.47 13.93l287.6 78.35c26.48 7.21 54.56 8.72 81 1.36 29.67-8.27 43.44-21.21 47.25-35.71 3.83-14.5-1.73-32.71-23.37-54.96-19.28-19.82-44.35-32.79-70.83-40l-97.51-26.56L282.8 30.22c-1.51-5.81-5.95-10.35-11.66-11.91L206.05.58c-10.56-2.88-20.9 5.32-20.71 16.44l47.92 164.21-102.2-27.84-27.59-67.88c-1.93-4.89-6.01-8.57-11.02-9.93L52.72 64.75c-10.34-2.82-20.53 5-20.72 15.88l.23 101.78c.19 8.91 6.03 17.34 12.58 23.25z"></path>
                    </svg>
                  )}
                </div>
                <div className={style.airportData}>
                  <span>
                    {airport.name}, {airport.iataCode}
                  </span>
                  <p>
                    {airport.city}, {airport.country}
                  </p>
                </div>
              </button>
            ))
          ) : (
            <div className={style.notFoundContainer}>
              <Image
                src="https://res.cloudinary.com/dnrprmypf/image/upload/q_auto:low/v1753978919/Projects%20Images/Meridian/Utils/world_dots.webp"
                alt="world_dots"
                fill
                className={style.notFoundImage}
              />
              {fetchStatus === "notFetched" && (
                <p>SEARCH AN AIRPORT BY NAME OR CITY.</p>
              )}
              
              {fetchStatus === "fetching" && (
                <InfinityLoader scale="1.2" color="rgba(133, 133, 133, 1)" />
              )}

              {fetchStatus === "notFound" && (
                <p>NO AIRPORTS FOUND MATCHING YOUR SEARCH.</p>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
