export type DemoPaymentStatus = "Pending" | "Completed" | "Cancelled"

export type DemoPayment = {
  reference: string
  amount: string
  status: DemoPaymentStatus
}
