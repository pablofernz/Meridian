export interface IFlightData {
  origin: {
    string: string;
    skyID: string;
    entityID: string;
  };
  destination: {
    string: string;
    skyID: string;
    entityID: string;
  };
  date: string;
  date_string: string;
  return_date: string;
  return_date_string: string;
}

export interface IAirportData {
    name: string;
  city: string;
  country: string;
  iataCode?: string;
  entityID: string;
}
