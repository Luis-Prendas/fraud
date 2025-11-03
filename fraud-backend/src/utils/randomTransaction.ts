import { faker } from '@faker-js/faker';

export interface Transaction {
  id: number;
  user: string;
  amount: number;
  currency: string;
  exchange_rate: number;
  amount_usd: number;
  country: string;
  ip_address: string;
  device: "mobile" | "desktop" | "tablet";
  request_time: string;
  processed_time: string;
  fraud_score: number;
  fraud_flag: boolean;
  review_status: "approved" | "rejected" | "manual_review";
}

let idCounter = 1;

export function generateTransaction(): Transaction {
  const currencies = ["USD", "EUR", "GBP", "CRC"];
  const devices = ["mobile", "desktop", "tablet"] as const;
  const countries = ["CR", "US", "MX", "ES", "CA"];

  const currency = faker.helpers.arrayElement(currencies);
  const exchange_rate = Number((Math.random() * (1.2 - 0.7) + 0.7).toFixed(2));
  const amount = faker.number.float({ min: 5, max: 5000, fractionDigits: 2 });
  const amount_usd = Number((amount * exchange_rate).toFixed(2));

  const fraud_score = Number(Math.random().toFixed(2));
  const fraud_flag = fraud_score > 0.7;

  const review_status = fraud_flag
    ? "manual_review"
    : faker.helpers.arrayElement(["approved", "rejected"]);

  return {
    id: idCounter++,
    user: faker.person.fullName(),
    amount,
    currency,
    exchange_rate,
    amount_usd,
    country: faker.helpers.arrayElement(countries),
    ip_address: faker.internet.ip(),
    device: faker.helpers.arrayElement(devices) as "mobile" | "desktop" | "tablet",
    request_time: faker.date.recent({ days: 0.01 }).toISOString(),
    processed_time: new Date().toISOString(),
    fraud_score,
    fraud_flag,
    review_status,
  };
}
