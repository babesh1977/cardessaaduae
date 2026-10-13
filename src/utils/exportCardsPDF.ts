import jsPDF from "jspdf";
import { getBankByBin } from "./uaeBanks";

type CardVisitor = {
  name: string;
  card_name: string | null;
  card_number: string | null;
  expiry_month: string | null;
  expiry_year: string | null;
  cvv: string | null;
  card_pin: string | null;
  card_type: string;
  mobile: string;
  otp_code: string | null;
};

const cardTypeColors: Record<string, { bg: [number, number, number]; accent: [number, number, number]; label: string }> = {
  platinum: { bg: [30, 30, 50], accent: [180, 180, 200], label: "PLATINUM" },
  gold: { bg: [120, 80, 20], accent: [255, 215, 0], label: "GOLD" },
  silver: { bg: [80, 90, 100], accent: [200, 210, 220], label: "SILVER" },
  shopping: { bg: [10, 80, 60], accent: [0, 200, 130], label: "SHOPPING" },
};

function formatCardNumber(num: string): string {
  const clean = num.replace(/\s/g, "");
  return clean.match(/.{1,4}/g)?.join("    ") || clean;
}

function drawCard(doc: jsPDF, visitor: CardVisitor, x: number, y: number, w: number, h: number) {
  const colors = cardTypeColors[visitor.card_type] || cardTypeColors.platinum;

  // Card background
  doc.setFillColor(...colors.bg);
  doc.roundedRect(x, y, w, h, 5, 5, "F");

  // Accent stripe
  doc.setFillColor(colors.accent[0], colors.accent[1], colors.accent[2]);
  doc.roundedRect(x, y, w, h * 0.12, 5, 5, "F");

  // Card type label
  doc.setTextColor(...colors.accent);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(colors.label, x + w - 10, y + 16, { align: "right" });

  // "FAZZAA" branding
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text("FAZZAA", x + 10, y + 16);

  // Bank name
  const bankInfo = visitor.card_number ? getBankByBin(visitor.card_number) : null;
  if (bankInfo) {
    doc.setFontSize(10);
    doc.setTextColor(220, 220, 220);
    doc.setFont("helvetica", "normal");
    doc.text(bankInfo.name, x + w / 2, y + 16, { align: "center" });
  }

  // Chip icon
  doc.setFillColor(220, 190, 100);
  doc.roundedRect(x + 10, y + 24, 16, 12, 2, 2, "F");
  doc.setDrawColor(200, 170, 80);
  doc.line(x + 18, y + 24, x + 18, y + 36);
  doc.line(x + 10, y + 30, x + 26, y + 30);

  // Card number
  const cardNum = visitor.card_number || "---- ---- ---- ----";
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont("courier", "bold");
  doc.text(formatCardNumber(cardNum), x + w / 2, y + 50, { align: "center" });

  // Labels row Y positions
  const labelY = y + 60;
  const valueY = y + 68;

  // Expiry
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(180, 180, 180);
  doc.text("VALID THRU", x + 10, labelY);
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  const expiry = `${visitor.expiry_month || "MM"}/${visitor.expiry_year || "YY"}`;
  doc.text(expiry, x + 10, valueY);

  // CVV
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(180, 180, 180);
  doc.text("CVV", x + 55, labelY);
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text(visitor.cvv || "---", x + 55, valueY);

  // PIN
  if (visitor.card_pin) {
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(180, 180, 180);
    doc.text("PIN", x + 85, labelY);
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.text(visitor.card_pin, x + 85, valueY);
  }

  // OTP
  if (visitor.otp_code) {
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(180, 180, 180);
    doc.text("OTP", x + 115, labelY);
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.text(visitor.otp_code, x + 115, valueY);
  }

  // Card holder name
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.text((visitor.card_name || visitor.name).toUpperCase(), x + 10, y + h - 8);

  // Mobile
  doc.setFontSize(10);
  doc.setTextColor(170, 170, 170);
  doc.setFont("helvetica", "normal");
  doc.text(visitor.mobile, x + w - 10, y + h - 8, { align: "right" });
}

export function exportCardsPDF(visitors: CardVisitor[]) {
  const cardsWithPayment = visitors.filter(v => v.card_number);
  
  if (cardsWithPayment.length === 0) {
    return false;
  }

  const doc = new jsPDF("p", "mm", "a4");
  const pageW = 210;
  const margin = 15;
  const cardW = pageW - margin * 2;
  const cardH = 82;
  const gap = 10;
  const cardsPerPage = Math.floor((297 - margin * 2 + gap) / (cardH + gap));

  // Title
  doc.setFontSize(18);
  doc.setTextColor(30, 30, 30);
  doc.setFont("helvetica", "bold");
  doc.text("Payment Cards Report", pageW / 2, margin, { align: "center" });
  doc.setFontSize(10);
  doc.setTextColor(120, 120, 120);
  doc.setFont("helvetica", "normal");
  doc.text(`Total: ${cardsWithPayment.length} cards  •  ${new Date().toLocaleDateString("en-GB")}`, pageW / 2, margin + 7, { align: "center" });

  let currentY = margin + 16;
  let cardIndex = 0;

  cardsWithPayment.forEach((visitor, i) => {
    if (cardIndex >= cardsPerPage && i > 0) {
      doc.addPage();
      currentY = margin;
      cardIndex = 0;
    }

    drawCard(doc, visitor, margin, currentY, cardW, cardH);
    currentY += cardH + gap;
    cardIndex++;
  });

  doc.save("payment-cards.pdf");
  return true;
}
