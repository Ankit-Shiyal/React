export const formatPrice = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export const getDifficultyVariant = (difficulty) => {
  switch (difficulty) {
    case "Easy":
      return "success";
    case "Moderate":
      return "warning";
    case "Challenging":
      return "danger";
    default:
      return "secondary";
  }
};

export const formatBookingDate = (value) => {
  if (!value) return "—";
  const date = typeof value?.toDate === "function" ? value.toDate() : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};
