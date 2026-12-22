
function calculatePrice(price, tax) {
  return price + (price * tax) / 100;
}

const productPrice = 1000;
const taxPercentage = 18;

const finalPrice = calculatePrice(productPrice, taxPercentage);

console.log("Product Price: ₹" + productPrice);
console.log("Tax: " + taxPercentage + "%");
console.log("Final Price: ₹" + finalPrice);
