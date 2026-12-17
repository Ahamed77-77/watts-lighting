// Rows follow the catalogue. Each pair is [Warm light, Daylight].
const roundCodes = [[2,1], [4,3], [6,5], [8,7]];
const squareCodes = [[10,9], [12,11], [14,13], [16,15]];
function skuNumber(shapeIndex, wattIndex, lightMode) {
  const codes = shapeIndex === 0 ? roundCodes : squareCodes;
  return codes[wattIndex][lightMode - 1];
}

// Enter approved LKR prices by SKU. Missing values trigger a quote request.
// HOMEMART brand page sale prices. Round 6W daylight and square 18W daylight unlisted.
const prices = {
 WAT0002:1188, WAT0003:1818, WAT0004:1818, WAT0005:2280,
 WAT0006:2280, WAT0007:3036, WAT0008:2760, WAT0009:1188,
 WAT0010:1188, WAT0011:1818, WAT0012:1818, WAT0014:2280,
 WAT0015:3036, WAT0016:2760
};
const deliveryFee = null;
const whatsapp = '94762888886';
