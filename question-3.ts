function getValueByPath(obj: object, path: string): any {
  const keys = path.split(".");
  let result: any = obj;

  for (let key of keys) {
    if (result && result.hasOwnProperty(key)) {
      result = result[key];
    } else {
      return undefined;
    }
  }

  return result;
}

const obj = { a: { b: { c: 42 } } };
console.log(getValueByPath(obj, "a.b.c"));
console.log(getValueByPath(obj, "a.x.c"));
