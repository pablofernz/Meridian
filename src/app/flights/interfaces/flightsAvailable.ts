export interface IFlightsAvailable {
  id: string;
  price: {
    value: number;
    formatted: string;
  };
  departure: {
    airportCode: string;
    city: string;
    name: string;
    dateTime: string;
  };
  arrival: {
    airportCode: string;
    city: string;
    name: string;
    dateTime: string;
  };
  durationMinutes: number;
  stops: number;
  airline: {
    name: string;
    code: string;
    logo: string;
  };
  flightNumber: string;
  tags: string[];
}
