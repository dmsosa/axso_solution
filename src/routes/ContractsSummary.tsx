import DropdownComponent from "../components/Others/DropdownComponent/DropdownComponent";
import ContractList from "../components/Dashboard/ContractList";
import { CONTRACTS } from "../service/contractService";

export default function ContractsSummary() {
  return (
        <section className="bg-white shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
                Contracts Summary
            </h2>
            <DropdownComponent title="Contracts Overview">
                <ContractList contracts={CONTRACTS}></ContractList>
            </DropdownComponent>
            <p className="text-gray-700 mb-6">
                This is your overview section. You can access all contracts or review them by unit from here.
            </p>
            <h4 className="font-semibold text-gray-900">contracts count: {CONTRACTS.length}</h4>
        </section>
  );
}
