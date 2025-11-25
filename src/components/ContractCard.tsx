import { formatDate } from "../helpers";


interface IContractCardProps {
    type: string;
    commodity: 'power' | 'local' | 'remote';
    signatureDate: Date;
    country: 'france' | 'spain' | 'switzerland';
    startDate: Date;
    endDate: Date;
}

export default function ContractCard ({ type, signatureDate, commodity, country, startDate, endDate }: IContractCardProps ) {
  return (
  <div className="contract-card">
    <div className="data-entry">
        <h4 className="fw-bold">Contract Type:</h4>
        <span className="fw-light">{type}</span>
    </div>
    <div className="data-entry">
        <h4 className="fw-bold">Signature Date:</h4>
        <span className="fw-light">{formatDate(signatureDate)}</span>
    </div>
    <div className="data-entry">
        <h4 className="fw-bold">Country:</h4>
        <span className="fw-light">{country}</span>
    </div>
    <div className="data-entry">
        <h4 className="fw-bold">Commodity:</h4>
        <span className="fw-light">{commodity}</span>
    </div>
    <div className="data-entry">
        <h4 className="fw-bold">Period</h4>
        <span className="fw-light">{formatDate(startDate)} - {formatDate(endDate)}</span>
    </div>
  </div>
  );
};

