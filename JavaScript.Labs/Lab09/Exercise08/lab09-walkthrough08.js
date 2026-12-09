// Kiểm tra các trường nhập liệu trống khi người dùng gửi form
function checkForEmptyFields(e) {
    var cssSelector = "input[type=text],input[type=password]";
    var fields = document.querySelectorAll(cssSelector);

    var fieldList = [];

    for (var i = 0; i < fields.length; i++) {
        if (fields[i].value == null || fields[i].value == "") {
            e.preventDefault();
            fieldList.push(fields[i]);
        }
    }

    var errorArea = document.getElementById("errors");
    errorArea.className = "hidden";

    var msg = "The following fields can't be empty: ";

    if (fieldList.length > 0) {
        for (var i = 0; i < fieldList.length; i++) {
            msg += fieldList[i].id;
            if (i < fieldList.length - 1) {
                msg += ", ";
            }
        }
        errorArea.innerHTML = "<p>" + msg + "</p>";
        errorArea.className = "visible";
    }
}

// Khởi tạo lắng nghe sự kiện submit cho form #sampleForm
function init() {
    document.getElementById("sampleForm").addEventListener(
        "submit",
        checkForEmptyFields
    );
}

window.addEventListener("load", init);
