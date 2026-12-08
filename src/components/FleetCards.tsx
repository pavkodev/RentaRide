import { useContext, useEffect, useState } from "react";
import type { carInfo } from "../types/types";
import RentalCard from "./RentalCard";
import { RentalContext } from "../contexts/RentalContext";

const FleetCards = () => {
  const dataPath = "https://api.npoint.io/8b37b84c2b7b1b848ea3.json";
  const [data, setData] = useState<carInfo[]>([]);
  const { days: rentalDays } = useContext(RentalContext);
  const { locations, setLocations } = useContext(RentalContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(dataPath);
        if (!response.ok) {
          throw new Error("Error fetching fleet data!");
        }
        const json = await response.json();
        json.forEach((datum: carInfo) => {
          const car: carInfo = {
            id: datum.id,
            brand: datum.brand,
            model: datum.model,
            year: datum.year,
            category: datum.category,
            transmission: datum.transmission,
            fuelType: datum.fuelType,
            doors: datum.doors,
            seats: datum.seats,
            largeBags: datum.largeBags,
            smallBags: datum.smallBags,
            airConditioning: datum.airConditioning,
            location: {
              city: datum.location.city,
              airportCode: datum.location.airportCode,
              country: datum.location.country,
            },
            rentalCompany: {
              name: datum.rentalCompany.name,
              logoUrl: datum.rentalCompany.logoUrl,
            },
            imageUrl: datum.imageUrl,
            pricing: {
              dailyRate: datum.pricing.dailyRate,
              currency: datum.pricing.currency,
            },
            rating: datum.rating,
            policies: {
              freeCancellation: datum.policies.freeCancellation,
              unlimitedMileage: datum.policies.unlimitedMileage,
              fuelPolicy: datum.policies.fuelPolicy,
              securityDeposit: datum.policies.securityDeposit,
            },
          };
          setData((prev: carInfo[]) => [...prev, car]);

          setLocations((prevLocations: string[]): string[] => {
            if (
              !prevLocations.includes(
                car.location.city + ", " + car.location.country,
              )
            ) {
              return [
                ...prevLocations,
                car.location.city + ", " + car.location.country,
              ];
            } else return prevLocations;
          });
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [setLocations]);

  useEffect(() => {
    console.log(data);
    console.log(locations);
  }, [data, locations]);
  return rentalDays ? (
    <div className="m-auto grid w-fit sm:grid-cols-2 lg:grid-cols-3 xl:block">
      {data.slice(0, 20).map((datum, index) => (
        <RentalCard key={index + datum.id} car={datum} />
      ))}
    </div>
  ) : (
    <p className="m-auto my-10 text-center">
      Please select your desired date range.
    </p>
  );
};
export default FleetCards;
