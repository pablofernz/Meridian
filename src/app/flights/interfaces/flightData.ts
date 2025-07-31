export interface IFlightData {
  origin: string;
  destination: string;
  departure_date: string;
  return_date?: string;
  departure_date_string: string;
  return_date_string?: string;
  adults: number;
}

export interface IAirportData {
    name: string;
  city: string;
  country: string;
  iataCode?: string;
  entityID: string;
}
