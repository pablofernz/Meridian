"use client";

import ReactDOM from "react-dom";
import style from "./flightsOverview.module.scss";
import { motion } from "motion/react";
import { useRef } from "react";
import { useOutsideClick } from "@/app/flights/handlers/outsideClick";
import { FlightCard } from "./components/flightCard";
import { IFlightsAvailable } from "../../interfaces/flightsAvailable";

/**
 * This component is a portal that renders the flights overview with cards.
 * It handles outside clicks to close the component.
 * It also fixes the hydratation issues by checking if the document is defined.
 * @param {{ close: () => void; availableFlights: IFlightsAvailable[] }} props
 * @returns
 */

interface FlightsOverviewProps {
  close: () => void;
  availableFlights: IFlightsAvailable[] | null;
}

export default function FlightsOverview({
  close,
  availableFlights,
}: FlightsOverviewProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useOutsideClick(ref, close);

  if (typeof document === "undefined") return null;

  const flightsCountText =
    availableFlights?.length === 0
      ? "No flights available"
      : `${availableFlights?.length} flight${
          availableFlights!.length > 1 ? "s" : ""
        } available`;

  return ReactDOM.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { delay: 0.5 } }}
      className={style.container}
    >
      <motion.div
        initial={{ y: "100vh", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ opacity: 1, y: "100vh" }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className={style.flightsOverviewContainer}
        ref={ref}
      >
        <div className={style.dot}></div>
        <p>{flightsCountText || 0}</p>
        <div className={style.flightsWrapper}>
          {availableFlights?.map((flight, index) => (
            <FlightCard key={index} flightData={flight} />
          ))}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
