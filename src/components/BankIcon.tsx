interface BankIconProps {
  bankName: string;
  color: string;
  size?: number;
}

const BankIcon = ({ bankName, color, size = 24 }: BankIconProps) => {
  // Get short abbreviation for the bank
  const getAbbreviation = (name: string): string => {
    const map: Record<string, string> = {
      "Emirates NBD": "EN",
      "ADCB": "AC",
      "FAB": "FA",
      "Mashreq": "MQ",
      "DIB": "DI",
      "RAKBANK": "RK",
      "CBD": "CB",
      "SIB": "SI",
      "ADIB": "AD",
      "EI": "EI",
      "Ajman Bank": "AJ",
      "NBF": "NF",
      "NBQ": "NQ",
      "BoS": "BS",
      "UAB": "UA",
      "FH": "FH",
      "Al Hilal": "AH",
      "Invest Bank": "IB",
      "Noor Bank": "NR",
    };
    return map[name] || name.slice(0, 2).toUpperCase();
  };

  const abbr = getAbbreviation(bankName);

  return (
    <div
      className="rounded-full flex items-center justify-center font-bold text-white shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        fontSize: size * 0.4,
        lineHeight: 1,
      }}
    >
      {abbr}
    </div>
  );
};

export default BankIcon;
