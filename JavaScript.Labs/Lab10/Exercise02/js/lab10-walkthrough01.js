$(function () {
    // 1. Chọn textarea #msgArea và đặt giá trị bằng val()
    var msg = $('#msgArea');
    msg.val("here is some new text");

    // 2. Thay đổi nội dung HTML của #first
    $('#first').html("new Title (Exercise 10.2)");

    // 3. Đọc thuộc tính class của #msgArea và gán vào textarea
    $('#msgArea').val("My class is " + $('#msgArea').attr("class"));

    // 4. Chọn tất cả button và đổi màu nền thành đỏ
    var buttons = $('button');
    buttons.css('background-color', 'red');

    // 5. Đổi màu nền của body thành ivory
    var temp = $('body');
    temp.css("background-color", "ivory");

    // 6. Thêm class selected cho .center-icons
    $('.center-icons').addClass('selected');
});
