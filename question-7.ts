function romanToInteger(roman: string): number {
  const romanMap: { [key: string]: number } = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total = 0;
  let previousValue = 0;

  for (let i = roman.length - 1; i >= 0; i--) {
    const newValue = romanMap[roman[i]];

    if (newValue < previousValue) {
      total -= newValue;
    } else {
      total += newValue;
    }

    previousValue = newValue;
  }

  return total;
}

const roman = "MCMXCIV";
const integer = romanToInteger(roman);
console.log(`Integer value of ${roman}: ${integer}`);
