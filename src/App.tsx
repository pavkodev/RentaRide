import "./App.css";
import "react-calendar/dist/Calendar.css";
import "./CustomCalendarStyling.css";
import Header from "./components/Header";
import FleetCards from "./components/FleetCards";
import { RentalContext } from "./contexts/RentalContext";
import { useState } from "react";

function App() {
  const [days, setDays] = useState<number | null>(null);
  const [locations, setLocations] = useState<string[]>([]);
  return (
    <RentalContext.Provider value={{ days, setDays, locations, setLocations }}>
      <Header />
      <FleetCards />
    </RentalContext.Provider>
  );
}

export default App;
