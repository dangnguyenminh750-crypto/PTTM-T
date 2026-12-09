$(function () {
    // Tạo phần tử ảnh mới bằng cú pháp jQuery
    var img = $('<img class="inserted-img" alt="Inserted image" src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'120\' height=\'60\'><rect width=\'120\' height=\'60\' rx=\'6\' fill=\'%2316a34a\'/><text x=\'16\' y=\'36\' fill=\'white\' font-size=\'14\' font-family=\'Arial\'>jQuery Img</text></svg>">');
    var panel = $('.panel');

    // Mặc định chèn vào cuối bên trong panel khi tải trang
    panel.append(img);

    // Cho phép thử nghiệm các vị trí chèn khác nhau
    $('#btnAfter').click(function () {
        panel.after(img);
    });

    $('#btnBefore').click(function () {
        panel.before(img);
    });

    $('#btnAppend').click(function () {
        panel.append(img);
    });

    $('#btnPrepend').click(function () {
        panel.prepend(img);
    });
});
