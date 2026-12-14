function add(a: number, b: number) {
  const result = a + b;
  return result;
}

const subtract = (a: number, b: number) => {
  const result = a - b;
  return result;
};

console.log("Vysledek scitani " + add(15, 26));
console.log("Vysledek odcitani " + subtract(26, 15));
