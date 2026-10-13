import { useMemo, useState } from "react";
import BankIcon from "./BankIcon";
import { getBankByBin, getCardType } from "@/utils/uaeBanks";

interface CardProps {
  cardNumber: string;
  cardName: string;
  expiryMonth: string;
  expiryYear: string;
  cvv?: string;
}

export default function CreditCard3D({ cardNumber, cardName, expiryMonth, expiryYear, cvv }: CardProps) {
  const [manualFlip, setManualFlip] = useState(false);
  const isFlipped = manualFlip;
  const bankInfo = useMemo(() => getBankByBin(cardNumber), [cardNumber]);
  const cardType = useMemo(() => getCardType(cardNumber), [cardNumber]);
  const displayNumber = useMemo(() => {
    const num = cardNumber.replace(/\s/g, "");
    if (!num) return "•••• •••• •••• ••••";
    const padded = num.padEnd(16, "•");
    return `${padded.slice(0, 4)} ${padded.slice(4, 8)} ${padded.slice(8, 12)} ${padded.slice(12, 16)}`;
  }, [cardNumber]);

  const displayName = cardName || "CARD HOLDER";
  const displayExpiry = `${expiryMonth || "MM"}/${expiryYear ? expiryYear.slice(-2) : "YY"}`;
  const displayCvv = cvv || "•••";

  return (
    <div className="w-full mb-4 cursor-pointer" style={{ perspective: "1000px" }} onClick={() => setManualFlip(!manualFlip)}>
      <div
        className="relative w-full transition-transform duration-700"
        style={{
          aspectRatio: "1.586",
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="w-full h-full bg-gradient-to-br from-[#0a1628] via-[#132144] to-[#0d1b3e] p-5 flex flex-col justify-between relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5" />
            <div className="absolute -bottom-16 -left-10 w-48 h-48 rounded-full bg-white/[0.03]" />
            <div className="absolute top-1/2 right-1/4 w-24 h-24 rounded-full bg-[#d4a853]/10" />

            {/* Top row */}
            <div className="flex justify-between items-start relative z-10">
              {/* Chip + Bank */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 rounded-md bg-gradient-to-br from-[#d4a853] to-[#b8922e] relative overflow-hidden shadow-md">
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#a07d25]/60" />
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-[#a07d25]/60" />
                </div>
                {/* Contactless */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="opacity-40">
                  <path d="M8 4C11.5 4.5 14.5 7.5 15 11" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M5 7C8 7.5 11 10 11.5 13" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M2 10C4.5 10.5 7 12.5 7.5 15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                {bankInfo && (
                  <div className="flex items-center gap-1.5">
                    <BankIcon bankName={bankInfo.name} color={bankInfo.color} size={26} />
                    <span className="text-white/70 text-[10px] font-medium tracking-wide">{bankInfo.name}</span>
                  </div>
                )}
              </div>
              {/* Brand */}
              <span className="text-white font-bold text-xl tracking-wider opacity-90" style={{ fontStyle: "italic" }}>
                {cardType === "mastercard" ? "MC" : cardType === "amex" ? "AMEX" : "VISA"}
              </span>
            </div>

            {/* Card number */}
            <div className="relative z-10 my-auto">
              <p className="text-white/90 text-base sm:text-lg tracking-[0.2em] font-mono text-center" dir="ltr">
                {displayNumber}
              </p>
            </div>

            {/* Bottom row */}
            <div className="flex justify-between items-end relative z-10" dir="ltr">
              <div>
                <p className="text-white/40 text-[9px] uppercase tracking-wider mb-0.5">Card Holder</p>
                <p className="text-white/80 text-xs font-medium tracking-wider uppercase">{displayName}</p>
              </div>
              <div className="text-right">
                <p className="text-white/40 text-[9px] uppercase tracking-wider mb-0.5">Valid Thru</p>
                <p className="text-white/80 text-xs font-medium">{displayExpiry}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="w-full h-full bg-gradient-to-br from-[#0a1628] via-[#132144] to-[#0d1b3e] flex flex-col relative">
            {/* Magnetic stripe */}
            <div className="w-full h-12 bg-[#1a1a1a] mt-6" />

            {/* Signature + CVV */}
            <div className="px-5 mt-5 flex items-center gap-3">
              <div className="flex-1 h-9 bg-white/80 rounded-md relative overflow-hidden">
                <div className="absolute inset-0 flex items-center px-2">
                  <div className="w-full h-[1px] bg-gray-300" />
                </div>
              </div>
              <div className="bg-white rounded-md px-3 py-1.5 min-w-[50px] text-center">
                <p className="text-[10px] text-gray-500 mb-0.5">CVV</p>
                <p className="text-gray-900 font-bold font-mono text-sm tracking-wider">{displayCvv}</p>
              </div>
            </div>

            {/* Bank text */}
            <div className="mt-auto px-5 pb-4">
              <p className="text-white/30 text-[8px] text-center">This card is property of the issuing bank. If found, please return to any branch.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
