import { IFlightData } from "@/app/flights/interfaces/flightData";

/**
 * Validates that the required fields of the flight data are populated.
 *
 * If the flight is one-way, the function only checks for origin, destination and
 * date. If the flight is a return trip, the function will also check for the
 * return date.
 *
 * @param {IFlightData} flightData - The flight data to validate.
 * @param {boolean} isOneWayTrip - Whether the flight is a one-way trip or not.
 * @returns {string | null} The error message if any of the required fields are
 *     missing, or null if all the required fields are present.
 */

export function validateFlightData(
  flightData: IFlightData,
  isOneWayTrip: boolean
): string | null {
  if (!flightData.origin.skyID) return "Missing origin";
  if (!flightData.destination.skyID) return "Missing destination";
  if (!flightData.date) return "Missing date";

  if (!isOneWayTrip) {
    if (!flightData.return_date) return "Missing return date";
  }

  return null;
}