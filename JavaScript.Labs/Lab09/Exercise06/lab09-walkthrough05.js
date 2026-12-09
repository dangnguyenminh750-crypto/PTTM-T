// Gắn sự kiện mouseover cho tất cả phần tử có class .movingDiv sau khi trang tải xong
window.addEventListener("load", function () {
    var divs = document.querySelectorAll(".movingDiv");

    for (var i = 0; i < divs.length; i++) {
        divs[i].addEventListener("mouseover", function (e) {
            // Có thể đặt breakpoint tại dòng dưới để kiểm tra đối tượng e và e.target
            alert("triggered by " + e.target.id);
        });
    }
});
