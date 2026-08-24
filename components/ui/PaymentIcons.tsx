import type { IconType } from "react-icons";
import {
  SiAmericanexpress,
  SiApplepay,
  SiDiscover,
  SiMastercard,
  SiPaypal,
  SiVisa,
} from "react-icons/si";

export type PaymentMethod = {
  name: string;
  Icon: IconType;
};

export const paymentMethods: PaymentMethod[] = [
  { name: "Visa", Icon: SiVisa },
  { name: "Mastercard", Icon: SiMastercard },
  { name: "American Express", Icon: SiAmericanexpress },
  { name: "Discover", Icon: SiDiscover },
  { name: "PayPal", Icon: SiPaypal },
  { name: "Apple Pay", Icon: SiApplepay },
];
