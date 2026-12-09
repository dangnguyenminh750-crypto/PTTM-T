// 1. Chọn textarea theo ID và gán giá trị
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

// 2. Chọn phần tử theo ID và đổi innerHTML
var title = document.getElementById("pageTitle");
title.innerHTML = "Exercise 9.1 – New Title (DOM Selection)";

// 3. Lấy innerText của #first và kiểm tra thuộc tính class
var firstText = document.getElementById("first").innerText;
var oldClass = msg.getAttribute("class");

// 4. Chọn phần tử theo tên thẻ và class
var textareas = document.getElementsByTagName("textarea");
var counts = document.getElementsByClassName("count-number");
var spans = document.getElementsByTagName("span");

var spanOutput = "";
for (var i = 0; i < spans.length; i++) {
    spanOutput += spans[i].innerText + " ";
}

// 5. Chọn phần tử bằng querySelector và querySelectorAll
var firstP = document.querySelector("#first p");
var allPs = document.querySelectorAll("#first p");

// Tổng hợp kết quả vào textarea để dễ quan sát
textareas[0].value =
    "innerText của #first: " + firstText + "\n" +
    "Class ban đầu của msgArea: " + oldClass + "\n" +
    "Số phần tử .count-number: " + counts.length + "\n" +
    "Nội dung các thẻ span: " + spanOutput + "\n" +
    "Số thẻ p trong #first: " + allPs.length + "\n" +
    "Đoạn p đầu tiên: " + firstP.innerText;

// 6. Thay đổi thuộc tính class và màu nền bằng style
msg.setAttribute("class", "highlight-box");
document.getElementById("features").style.backgroundColor = "green";
document.getElementById("features").style.color = "white";
