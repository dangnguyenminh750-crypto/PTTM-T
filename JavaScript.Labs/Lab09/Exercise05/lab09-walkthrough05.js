// Chờ toàn bộ trang và DOM tải xong mới truy cập #div1
window.addEventListener("load", function () {
    var divToGet = document.getElementById("div1");
    alert(divToGet.innerHTML);
});
