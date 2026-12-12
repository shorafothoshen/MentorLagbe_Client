export type ProAudience = "student" | "tutor";

// /pricing page ar in-app upgrade prompt duitai ei ek source theke price dekhay
export const PRO_PLANS = {
  student: {
    name: "Student Pro",
    price: "$10",
    period: "/ month",
    amount: 10,
    currency: "usd",
    features: ["Priority booking", "Unlimited bookmarks"],
  },
  tutor: {
    name: "Tutor Pro",
    price: "$15",
    period: "/ month",
    amount: 15,
    currency: "usd",
    features: ["Unlimited tuition posts", "Verified tutor badge"],
  },
} as const;
