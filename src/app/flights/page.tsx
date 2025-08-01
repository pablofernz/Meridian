"use client";

import style from "./page.module.scss";
import { AnimatePresence, motion } from "motion/react";
import { meridianLogo } from "./handlers/logo";
import NavBar from "./components/navBar/navBar";
import SearchComponent from "./components/search/search";
import FlightsOverview from "./components/flightsOverview/flightsOverview";
import { useEffect, useState } from "react";
import { IFlightsAvailable } from "./interfaces/flightsAvailable";

/**
 * The main component of the application. It renders the search component and the
 * footer with the places and images. It also handles the state of the search
 * component and the footer.
 *
 * @returns The JSX to render the main component.
 */

export default function Home() {
  const [flightOverviewOpen, setFlightOverviewOpen] = useState(false);
  const [availableFlights, setAvailableFlights] = useState<
    IFlightsAvailable[] | null
  >(null);
  const [placeToShow, setPlaceToShow] = useState<number>(0);

  const placesData = [
    {
      city: "Shibuya",
      country: "Japan",
      imageURL:
        "https://res.cloudinary.com/dnrprmypf/image/upload/q_20/v1754024268/Projects%20Images/Meridian/Utils/Shibuya.webp",
    },
    {
      city: "Amsterdam",
      country: "Netherlands",
      imageURL:
        "https://res.cloudinary.com/dnrprmypf/image/upload/q_15/v1754024493/Projects%20Images/Meridian/Utils/Amsterdam.webp",
    },
    {
      city: "Buenos Aires",
      country: "Argentina",
      imageURL:
        "https://res.cloudinary.com/dnrprmypf/image/upload/q_25/v1754024507/Projects%20Images/Meridian/Utils/BuenosAires.webp",
    },
    {
      city: "New York",
      country: "USA",
      imageURL:
        "https://res.cloudinary.com/dnrprmypf/image/upload/q_25/v1754024519/Projects%20Images/Meridian/Utils/NewYork.webp",
    },
  ];

  useEffect(() => {
    if (availableFlights) setFlightOverviewOpen(true);
  }, [availableFlights]);

  return (
    <div className={style.page}>
      <motion.div
        initial={{ y: "-0svh" }}
        animate={{ y: "-100svh" }}
        transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 1 }}
        className={style.loader}
      >
        {meridianLogo("100", "100", "rgb(247, 247, 242)")}
      </motion.div>

      <NavBar />
      <main>
        <SearchComponent setAvailableFlights={setAvailableFlights} />

        <div className={style.text}>
          <p>
            Travel light. <br /> Search faster.
          </p>
        </div>

        <div className={style.footer}>
          <div className={style.destinationSection}>
            {placesData.map((place, index) => (
              <div key={index} onMouseEnter={() => setPlaceToShow(index)}>
                <p>{place.city}</p>
                {placeToShow === index && (
                  <motion.span
                    layoutId="placeBackground"
                    className={style.placeBackground}
                  />
                )}
              </div>
            ))}
          </div>

          <div className={style.imagesSection}>
            <picture>
              <img
                src={placesData[placeToShow].imageURL}
                alt={placesData[placeToShow].city}
              />
            </picture>
            <p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                height="16"
                width="16"
              >
                <path
                  fillRule="evenodd"
                  d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                  clipRule="evenodd"
                />
              </svg>
              {placesData[placeToShow].city}, {placesData[placeToShow].country}
            </p>
          </div>

          <div className={style.shortTextSection}>
            <p>IN PARTNERSHIP WITH</p>
            <div className={style.airlinesContainer}>
              <picture>
                <img
                  src="https://res.cloudinary.com/dnrprmypf/image/upload/q_0/v1754024785/Projects%20Images/Meridian/Utils/emirates.webp"
                  alt="Emirates Logo"
                />
              </picture>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {flightOverviewOpen && (
            <FlightsOverview
              availableFlights={availableFlights}
              close={() => setFlightOverviewOpen(false)}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
