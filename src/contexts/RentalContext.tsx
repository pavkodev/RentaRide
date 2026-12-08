import { createContext, type SetStateAction } from "react";

export type TypeCalendarContext = {
  days: number | null;
  setDays: (days: number) => void;
};

export type TypeLocationsContext = {
  locations: string;
  setLocations: (locations: string[]) => void;
};

export type TypeRentalContext = {
  days: number | null;
  setDays: (days: number) => void;
  locations: string[];
  setLocations: (locations: string[] | SetStateAction<string[]>) => void;
};

export const RentalContext = createContext<TypeRentalContext>({
  days: null,
  setDays: () => {},
  locations: [],
  setLocations: () => {},
});
