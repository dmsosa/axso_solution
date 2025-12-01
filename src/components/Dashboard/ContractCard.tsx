import { Link } from "react-router";
import type { IContract } from "../../service/contractService";
import { Tooltip } from "../Others/TextTooltip";


interface IContractCardProps {
    contract: IContract;
}

export default function ContractCard ({ contract }: IContractCardProps ) {
  
  return (
    <div className="bg-white shadow-sm rounded-xl p-5 border border-gray-100 hover:shadow-md transition relative z-9999 hover:bg-blue-200">
      <Link to={`/contracts/${contract.id}`} state={{ name: '2' }}>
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
          <Tooltip content={contract.commodity}
          placement="bottom">
            <p className="max-w-[90%] truncate">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque odit obcaecati nesciunt! Ad dicta et quis nisi. Ratione minima impedit officiis reiciendis, fuga magni debitis deleniti, vel labore ipsam natus.</p>
          </Tooltip>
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
      </Link>
    </div>
  );
};
