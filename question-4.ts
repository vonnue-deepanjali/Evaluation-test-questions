function frequencySort(arr: number[]): number[] {
  const frequency: Record<number, number> = [];

  for (const num of arr) {
    frequency[num] = (frequency[num] || 0) + 1;
  }

  return arr.slice().sort((a, b) => {
    if (frequency[b] !== frequency[a]) {
      return frequency[b] - frequency[a];
    }
    return a - b;
  });
}

console.log(frequencySort([4, 5, 6, 5, 4, 3]));
