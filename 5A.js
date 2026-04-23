// Challenge 5A: Manual Inheritance System
// --- PARENT ---
function BaseOrder(id, symbol) {
    this.id = id;
    this.symbol = symbol;
}
BaseOrder.prototype.log = function() {
  console.log(`Order ${this.id}: ${this.symbol}`);
};

// --- CHILD ---
function LimitOrder(id, symbol, price) {
  BaseOrder.call(this, id, symbol); // Inherit Props
  this.price = price;
}

// Inherit Methods
LimitOrder.prototype = Object.create(BaseOrder.prototype);
LimitOrder.prototype.constructor = LimitOrder;

// Add Child-specific method
LimitOrder.prototype.execute = function() {
  console.log(`Executing ${this.symbol} at ${this.price}`);
};

// --- USAGE ---
const myTrade = new LimitOrder(101, "BTC", 65000);
myTrade.log();     // Works! (Inherited)
myTrade.execute(); // Works! (Own method)
