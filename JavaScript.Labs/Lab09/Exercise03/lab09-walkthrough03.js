// 1. Tạo node văn bản và thẻ <p> mới rồi thêm vào #first
var first = document.getElementById("first");

var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");

p.appendChild(text);
first.appendChild(p);

// 2. Xóa phần tử có ID "deleteThisOne" khỏi #iconList
var icons = document.getElementById("iconList");
var itemToDelete = document.getElementById("deleteThisOne");
if (itemToDelete) {
    icons.removeChild(itemToDelete);
}
