export const calculateDynamicPrice = ({ basePrice, stock, avgRating = 4, demandScore = 0.5 }) => {
  const stockFactor = stock < 10 ? 1.08 : stock > 100 ? 0.95 : 1;
  const ratingFactor = avgRating >= 4.5 ? 1.05 : avgRating <= 3 ? 0.96 : 1;
  const demandFactor = 0.95 + demandScore * 0.15;
  const raw = basePrice * stockFactor * ratingFactor * demandFactor;
  return Number(raw.toFixed(2));
};
