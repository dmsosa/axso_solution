import { useEffect, useState } from "react";
import { fetchContractById, type IContract } from "../../service/contractService";
import { useLocation, useParams } from "react-router";




export default function ContractMenu ( ) {
    const [contract, setContract ] = useState<IContract | undefined>(undefined);
    const [loading, setLoading ] = useState<boolean>(true);
    const { id } = useParams();
    const { state } = useLocation();
    
    useEffect(() => {
        if (state) return;
        fetchContractById(Number(id)).then((c) => setContract(c)).catch((err) => console.log(err))
        .finally(() => setLoading(false));

    }, []);
  return loading ?
    <SkeletonContractCard/>
    :
    contract &&
    <div className="bg-white shadow-sm rounded-xl p-5 border border-gray-100 hover:shadow-md transition">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gray-800">Contract #{contract.id}</h2>

        <span className="px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-600">
          {contract.type}
        </span>
      </div>

      <div className="space-y-2 text-sm text-gray-700">
        <p>
          <span className="font-medium">Business:</span> {contract.business}
        </p>

        <p>
          <span className="font-medium">Commodity:</span> {contract.commodity}
        </p>

        <p>
          <span className="font-medium">Country:</span>{" "}
          {contract.country.charAt(0).toUpperCase() + contract.country.slice(1)}
        </p>

        <p>
          <span className="font-medium">Signature:</span>{" "}
          {contract.signatureDate.toLocaleDateString()}
        </p>

        <p>
          <span className="font-medium">Period:</span>{" "}
          {`${contract.startDate.toLocaleDateString()} - ${contract.endDate.toLocaleDateString()}`}
        </p>
      </div>
    </div>
;
};

function SkeletonContractCard() {
  return (
    <div className="w-full max-w-md rounded-lg border p-4 shadow-sm bg-white dark:bg-neutral-900 animate-pulse">
      {/* Header */}
      <div className="flex justify-between mb-4">
        <div className="h-4 w-24 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
        <div className="h-4 w-12 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
      </div>

      {/* Info rows */}
      <div className="space-y-3">
        <div className="h-3 w-40 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
        <div className="h-3 w-32 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
        <div className="h-3 w-48 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
        <div className="h-3 w-28 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
      </div>

      {/* Footer */}
      <div className="mt-4 h-8 w-24 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
    </div>
  );
}
