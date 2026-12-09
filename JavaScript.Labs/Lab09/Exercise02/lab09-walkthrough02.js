var first = document.getElementById("first");

// Kiểm tra các mối quan hệ node cha - con - anh em trong Console
console.log("first.firstChild:", first.firstChild);
console.log("first.firstChild.nextSibling:", first.firstChild.nextSibling);
console.log("first.parentNode:", first.parentNode);

// Duyệt childNodes của #stories và đổi màu nền các node không phải text node (nodeType === 1)
var stories = document.getElementById("stories");

for (var i = 0; i < stories.childNodes.length; i++) {
    console.log(
        "child " + i + " = " + stories.childNodes[i] +
        " nodeType=" + stories.childNodes[i].nodeType
    );

    if (stories.childNodes[i].nodeType === 1) {
        stories.childNodes[i].style.backgroundColor = "#fef3c7";
        stories.childNodes[i].style.padding = "8px";
        stories.childNodes[i].style.margin = "6px 0";
    }
}
