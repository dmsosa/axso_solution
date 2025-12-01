import type { TCountry } from "../../service/contractService";
import { useEffect, useState } from "react";
import { fetchCountryCode } from "../../service/countryService";
import { SimpleSpinner } from "../Others/Spinners/SimpleSpinner";


interface IContractCountryProps {
    country: TCountry;
}

export default function ContractCountry ({ country }: IContractCountryProps ) {
    const [ countryCode, setCode ] = useState<string|undefined>(undefined);
    const [loading, setLoading ] = useState<boolean>(true);
    
    useEffect(() => {
      fetchCountryCode(country)
      .then((c) => {
        setCode(c.code);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(true));

    }, []);
  return (
    <div>
        <span className="font-medium">Country:</span>{" "}
        <div className="flex justify-start items-center gap-2">
        <span className="max-w-[80%] truncate">{country.charAt(0).toUpperCase() + country.slice(1)}</span>
        { loading ? <SimpleSpinner colorClass="text-blue-500"></SimpleSpinner> : 
        countryCode ?
        // Fallback value
        <span className={`fi fi-${countryCode}`}></span>
        :
        <span className="block w-5 h-4 bg-gray-400 rounded-sm "></span>
        }
        </div>
    </div>
  );
};
