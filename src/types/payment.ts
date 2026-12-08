export type PaymentStatus = "Pending" | "Completed" | "Failed" | "Refunded";
export type PaymentMethod = "bKash" | "Nagad" | "Bank card";

export type Payment = {
  _id: string;
  reference: string;
  applicationId: string;
  tuitionId: string;
  payerId: string;
  payerName: string;
  amount: number;
  currency: "BDT";
  status: PaymentStatus;
  paymentMethod: PaymentMethod;
  createdAt: string;
};

export type DemoPaymentStatus = "Pending" | "Completed" | "Cancelled";

export type DemoPayment = {
  reference: string;
  amount: string;
  status: DemoPaymentStatus;
};
