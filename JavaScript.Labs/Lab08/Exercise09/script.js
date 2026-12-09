var isCanadian = true;

// 1. Khai báo hàm thông thường (Function declaration)
function taxRate() {
    if (isCanadian) {
        return 0.05;
    } else {
        return 0.0;
    }
}

function calculateTax(amount) {
    return amount * taxRate();
}

function calculateTotal(price, quantity) {
    return (price * quantity) + calculateTax(price * quantity);
}

document.write("<h2>1. Gọi hàm tính tổng tiền</h2>");
var amount = calculateTotal(15, 2);
document.write("Total: $" + amount.toFixed(2) + "<br>");

// 2. Hàm lồng nhau (Nested function)
function calculateTaxNested(amount) {
    function innerTaxRate() {
        if (isCanadian) {
            return 0.05;
        } else {
            return 0.0;
        }
    }

    return amount * innerTaxRate();
}

document.write("<h2>2. Hàm lồng nhau (Nested function)</h2>");
document.write("Tax (nested): $" + calculateTaxNested(30).toFixed(2) + "<br>");

// 3. Gán hàm cho biến (Function expression / Anonymous function)
var tax = function() {
    return 0.05;
};

// 4. Truyền hàm làm tham số
function calculateTaxWithCallback(amount, taxFunction) {
    return amount * taxFunction();
}

document.write("<h2>3. Truyền hàm làm tham số</h2>");
document.write("Tax (callback): $" + calculateTaxWithCallback(30, tax).toFixed(2) + "<br>");
