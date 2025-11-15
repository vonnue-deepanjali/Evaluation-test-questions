function flattenObject(obj: any, oldKey: string = "", result: any = {}): any {
  for (let key in obj) {
    const newKey = oldKey ? `${oldKey}.${key}` : key;

    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Array.isArray(obj[key])
    ) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }

  return result;
}

const result = { a: { b: { c: 1 } }, d: 2 };

console.log(flattenObject(result));
