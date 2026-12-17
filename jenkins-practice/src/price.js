// A small function the pipeline will test: adds GST to a price.
function withGst(price, rate = 0.18) {
  if (typeof price !== 'number' || price < 0) throw new Error('Price must be a positive number');
  return Math.round(price * (1 + rate));
}
module.exports = { withGst };
