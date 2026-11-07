export default function once(fn: Function) {
  let called = false;
  let result: any;

  return function () {
    if (called) {
      return result;
    }
    result = fn();
    return result;
  };
}
