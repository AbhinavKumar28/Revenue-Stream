export const names = [
  "Alex",
  "Jordan",
  "Sam",
  "Taylor",
  "Avery",
  "Riley",
  "Morgan",
  "Drew",
  "Quinn",
];
export const actions = [
  { type: "error", msg: (n) => `Error: ${n}'s payment failed` },
  { type: "signup", msg: (n: string) => `${n} signed up via Google` },
  { type: "signup", msg: (n: string) => `${n} created an account` },
  { type: "order", msg: (n: string) => `${n} upgraded to Pro plan` },
  { type: "order", msg: (n: string, x: number) => `${n} completed order #${x}` },
  { type: "view", msg: (n: string) => `${n} viewed the pricing page` },
];
