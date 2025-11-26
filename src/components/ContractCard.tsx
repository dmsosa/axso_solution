import type { IContract } from "../data/contractData";


interface IContractCardProps {
    contract: IContract;
}

export default function ContractCard ({ contract }: IContractCardProps ) {
  return (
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
          <span className="font-medium">Start:</span>{" "}
          {contract.startDate.toLocaleDateString()}
        </p>

        <p>
          <span className="font-medium">End:</span>{" "}
          {contract.endDate.toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};
