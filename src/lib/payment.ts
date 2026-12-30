// Payment estimates shown to visitors. The terms are always printed next to the
// amount (PAYMENT_TERMS), so change them here and the text follows.
export const ESTIMATE_RATE = 7.99; // % per year
export const ESTIMATE_MONTHS = 60;

export const PAYMENT_TERMS =
  `Estimate only: ${ESTIMATE_RATE}% APR over ${ESTIMATE_MONTHS} months, taxes not included. On approved credit; your rate may differ.`;

export function monthlyPayment(principal: number, rate = ESTIMATE_RATE, months = ESTIMATE_MONTHS): number {
  if (principal <= 0) return 0;
  const r = rate / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
}

/** The largest loan a monthly payment covers. */
export function loanFor(payment: number): number {
  return payment / monthlyPayment(1);
}
