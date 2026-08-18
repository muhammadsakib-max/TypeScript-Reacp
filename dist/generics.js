"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function useState(initialValue) {
    let value = initialValue;
    function setValue(newValue) {
        value = newValue;
    }
    return [value, setValue];
}
const [counter, setCounter] = useState(0);
console.log(counter);
//# sourceMappingURL=generics.js.map