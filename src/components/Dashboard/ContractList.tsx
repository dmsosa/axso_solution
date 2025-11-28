import type { IContract } from "../../service/contractService";
import ContractCard from "./ContractCard";


interface IContractListProps {
    contracts: IContract[];
}

export default function ContractList ({ contracts }: IContractListProps ) {
  return (
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 h-fit">
        {contracts.map((c) => {
          return (<ContractCard contract={c}></ContractCard>)
        })}
      </div>
  );
};
