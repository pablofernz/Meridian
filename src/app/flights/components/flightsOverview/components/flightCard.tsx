import Image from "next/image";
import style from "./flightCard.module.scss";
import { IFlightsAvailable } from "@/app/flights/interfaces/flightsAvailable";


interface FlightCardProps {
  flightData: IFlightsAvailable;
}
export function FlightCard({ flightData }: FlightCardProps) {
  const formatMinutes = (minutes: number): string =>
    minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`;

  const getTimeFromDateTime = (dateTime: string): string => {
    const date = new Date(dateTime);
    return `${date.getHours().toString().padStart(2, "0")}:${date
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className={style.card}>
      <div className={style.container}>
        <Image
          src="https://res.cloudinary.com/dnrprmypf/image/upload/q_auto:low/v1753978919/Projects%20Images/Meridian/Utils/world_dots.webp"
          alt="world_dots"
          fill
          className={style.worldDotsMap}
        />
        <div className={style.upperSide}>
          <div className={style.airline}>
            <p>{flightData.airline.name}</p>
          </div>

          <div className={style.flightDestinationData}>
            <div className={style.depart}>
              <span>{getTimeFromDateTime(flightData.departure.dateTime)}</span>
              <p>{flightData.departure.airportCode}</p>
              <span>{flightData.departure.city}</span>
            </div>

            <div className={style.time}>
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 576 512"
                height="30px"
                width="30px"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M480 192H365.71L260.61 8.06A16.014 16.014 0 0 0 246.71 0h-65.5c-10.63 0-18.3 10.17-15.38 20.39L214.86 192H112l-43.2-57.6c-3.02-4.03-7.77-6.4-12.8-6.4H16.01C5.6 128-2.04 137.78.49 147.88L32 256 .49 364.12C-2.04 374.22 5.6 384 16.01 384H56c5.04 0 9.78-2.37 12.8-6.4L112 320h102.86l-49.03 171.6c-2.92 10.22 4.75 20.4 15.38 20.4h65.5c5.74 0 11.04-3.08 13.89-8.06L365.71 320H480c35.35 0 96-28.65 96-64s-60.65-64-96-64z"></path>
              </svg>
              <span>{formatMinutes(flightData.durationMinutes)}</span>
            </div>

            <div className={style.arrival}>
              <span>{getTimeFromDateTime(flightData.arrival.dateTime)}</span>

              <p>{flightData.arrival.airportCode}</p>
              <span>{flightData.arrival.city}</span>
            </div>
          </div>
        </div>
        <div className={style.divider}>
          <div className={style.circle1}></div>
          <div className={style.circle2}></div>
        </div>
        <div className={style.bottomSide}>
          <p className={style.price}>
            {flightData.price.formatted} <span>/per person</span>
          </p>
          <button>BOOK</button>
        </div>
      </div>
    </div>
  );
}
