function useState<T>(initialValue: T):[T, (newValue: T) => void] {
  let value = initialValue;
  function setValue(newValue: T) {
    value = newValue;
  }
  return [value, setValue];
}

const [counter, setCounter] = useState<number>(0);



console.log(counter);
