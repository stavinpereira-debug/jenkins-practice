<<<<<<< HEAD
// A small function the pipeline will test: adds GST to a price.
function withGst(price, rate = 0.18) {
  if (typeof price !== 'number' || price < 0) throw new Error('Price must be a positive number');
  return Math.round(price * (1 + rate));
}
module.exports = { withGst };
=======

function calculatePrice(price, tax) {
  return price + (price * tax) / 100;
}

const productPrice = 1000;
const taxPercentage = 18;

const finalPrice = calculatePrice(productPrice, taxPercentage);

console.log("Product Price: ₹" + productPrice);
console.log("Tax: " + taxPercentage + "%");
console.log("Final Price: ₹" + finalPrice);
>>>>>>> origin/main
