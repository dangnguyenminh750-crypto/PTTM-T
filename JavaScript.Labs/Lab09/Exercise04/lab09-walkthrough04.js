// Hàm xử lý sự kiện click để ẩn/hiện phần tử #content kết hợp setTimeout
function simpleHandler(event) {
    var content = document.getElementById("content");
    var btn = document.getElementById("testButton");

    if (btn.innerHTML === "Hide") {
        content.className = "makeItDisappear";
        btn.innerHTML = "Show";
        setTimeout(function () {
            content.style.display = "none";
        }, 1000);
    } else {
        content.style.display = "block";
        btn.innerHTML = "Hide";
        setTimeout(function () {
            content.className = "makeItNormal";
        }, 500);
    }
}

// Đăng ký sự kiện click cho nút #testButton
var testButton = document.getElementById("testButton");
testButton.addEventListener("click", simpleHandler);

// Đăng ký sự kiện mouseover và mouseout cho hình #mainImage
var mainImage = document.getElementById("mainImage");
mainImage.addEventListener("mouseover", function () {
    mainImage.className = "makeItGray";
});

mainImage.addEventListener("mouseout", function () {
    mainImage.className = "makeItNormal";
});
