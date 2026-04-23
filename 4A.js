// Challenge 4A: Custom Object Method Binder

function print(x) {
    console.log(this.y + x)
}
// here 
Function.prototype.myBind = function(context, ...args) {
    const fn = this
    function boundFn(...newArgs) {
	const isNew = this instanceof boundFn 
	return fn.apply(isNew ? this : context, [...args, ...newArgs])
    }
     boundFn.prototype = Object.create(fn.prototype);
    return boundFn
}
function multiply(a, b) {
  console.log(`Context Name: ${this.name}, Result: ${a * b}`);
}

const double = multiply.myBind({ name: "Doubler" }, 2); 
double(5);  // Expected: Context Name: Doubler, Result: 10
double(10); // Expected: Context Name: Doubler, Result: 20

function Car(model) {
  this.model = model;
}

const BoundCar = Car.myBind({ model: "Old Junk" });

// Normal call uses the context
// (Note: Car doesn't return anything, so this might be undefined, but it tests context)

// 'new' call should IGNORE { model: "Old Junk" } and create a fresh object
const myTesla = new BoundCar("Tesla");
console.log(myTesla.model); // Expected: "Tesla" (NOT "Old Junk")
