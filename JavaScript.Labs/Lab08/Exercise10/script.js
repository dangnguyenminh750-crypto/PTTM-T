// 1. Tạo đối tượng bằng Object()
var order1 = new Object();
order1.product = "Self Portrait in a Straw Hat";
order1.price = 15.0;
order1.quantity = 2;
order1.total = function() {
    return this.price * this.quantity;
};

document.write("<h2>1. Tạo đối tượng bằng new Object()</h2>");
document.write("Product: " + order1.product + "<br>");
document.write("Price: $" + order1.price + "<br>");
document.write("Quantity: " + order1.quantity + "<br>");
document.write("Total: $" + order1.total() + "<br>");

// 2. Tạo đối tượng bằng Object Literal
var order2 = {
    product: "Self Portrait in a Straw Hat",
    price: 15.0,
    quantity: 2,
    total: function() {
        return this.price * this.quantity;
    }
};

document.write("<h2>2. Tạo đối tượng bằng Object Literal và truy cập bằng []</h2>");
document.write("Product: " + order2["product"] + "<br>");
document.write("Price: $" + order2["price"] + "<br>");
document.write("Total: $" + order2.total() + "<br>");

// 3. Constructor Function
function order(product, price, quantity) {
    this.product = product;
    this.price = price;
    this.quantity = quantity;

    this.total = function() {
        return this.price * this.quantity;
    };
}

// Tạo nhiều đối tượng (instance) từ constructor
var example1 = new order("Self Portrait in a Straw Hat", 15, 2);
var example2 = new order("Untitled #23", 10, 4);

document.write("<h2>3. Tạo đối tượng bằng Constructor Function</h2>");
document.write("Example 1: " + example1.product + " - Total: $" + example1.total() + "<br>");
document.write("Example 2: " + example2.product + " - Total: $" + example2.total() + "<br>");
