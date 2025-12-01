import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router";
import { fetchContractById, type IContract } from "../service/contractService";




export default function SingleContract ( ) {
    const { state } = useLocation();
    const [contract, setContract ] = useState<IContract | undefined>(state && state.contract ? state.contract : undefined);
    const [loading, setLoading ] = useState<boolean>(state && state.contract ? false : true);
    const { id } = useParams();
    
    useEffect(() => {
      if (state && state.contract) return;
      fetchContractById(Number(id)).then((c) => setContract(c)).catch((err) => console.log(err))
      .finally(() => setLoading(false));

    }, []);
  return loading ?
    <SkeletonContractCard/>
    :
    contract &&
    <div className="bg-white shadow-sm rounded-xl p-5 border border-gray-100 hover:shadow-md transition relative max-w-[60%] mx-auto min-w-[300px]">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gray-800">Contract #{contract.id}</h2>
        <span className="px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-600">
          {contract.type}
        </span>
      </div>

      <div className="space-y-2 text-sm text-gray-700">
        <div>
          <span className="font-medium single-line">Business:</span>
          <p className="max-w-[80%] truncate">{contract.business}</p>
        </div>
        <div>
          <span className="font-medium single-line">Commodity:</span>
          <p className="max-w-[80%]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque odit obcaecati nesciunt! Ad dicta et quis nisi. Ratione minima impedit officiis reiciendis, fuga magni debitis deleniti, vel labore ipsam natus.</p>
        </div>
        <div>
          <span className="font-medium">Country:</span>{" "}
          <div className="flex justify-start items-center gap-2">
            <span className="max-w-[80%] truncate">{contract.country.charAt(0).toUpperCase() + contract.country.slice(1)}</span>
            <span className="fi fi-ax"></span>
          </div>
        </div>
        <div>
          <span className="font-medium single-line">Signature:</span>
          <p className="max-w-[80%] truncate">{contract.signatureDate.toLocaleDateString()}</p>
        </div>
        <div>
          <span className="font-medium single-line">Period:</span>
          <p className="max-w-[80%] truncate">{`${contract.startDate.toLocaleDateString()} - ${contract.endDate.toLocaleDateString()}`}</p>
        </div>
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
