function findLongestChain(arr: number[]) {
  if (arr.length === 0) return { List: [], length: 0 };

  const n = arr.length;
  const length = Array(n).fill(1);           
  const previousIndex = Array(n).fill(-1);     

  let maxLength = 1;        
  let maxIndex = 0;         

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i] && length[j] + 1 > length[i]) {
        length[i] = length[j] + 1;
        previousIndex[i] = j;
      }
    }

    if (length[i] > maxLength) {
      maxLength = length[i];
      maxIndex = i;
    }
  }

  const longestSequence: number[] = [];
  let currentIndex = maxIndex;
  while (currentIndex !== -1) {
    longestSequence.push(arr[currentIndex]);
    currentIndex = previousIndex[currentIndex];
  }

  longestSequence.reverse();

  return { List: longestSequence, length: maxLength };
}

console.log(findLongestChain([5, 1, 2, 3, 0, 4, 6]));
