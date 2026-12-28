function withGst(price, rate = 0.18) {
  if (typeof price !== "number" || price < 0) {
    throw new Error("Price must be a positive number");
  }
  return Math.round(price * (1 + rate));
}

function calculateDiscount(price, discount) {
  if (price < 0 || discount < 0 || discount > 100) {
    throw new Error("Invalid price or discount");
  }
  return price - (price * discount) / 100;
}

module.exports = { withGst, calculateDiscount };