// Biến toàn cục xác định class CSS cho các hộp div
var boxClass = "movingDiv";

// 1. Hàm trả về giá trị
function outputSingleBox() {
    var box = "<div class='" + boxClass + "'>";
    box += "This is div 1";
    box += "</div>";

    return box;
}

document.write("<h2>1. Gọi hàm trả về giá trị</h2>");
document.write(outputSingleBox());

// 2. Hàm có tham số kết hợp vòng lặp và phạm vi biến
function outputBox(num) {
    var box = "<div id='div" + num + "' class='" + boxClass + "'>";
    box += "This is div " + num;
    box += "</div>";

    return box;
}

document.write("<h2>2. Gọi hàm có tham số bằng vòng lặp</h2>");
for (var count = 1; count < 6; count++) {
    document.write(outputBox(count));
}
