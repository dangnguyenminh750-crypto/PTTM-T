// 1. Khởi tạo mảng các ngày trong tuần
var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");

// 2. Thêm phần tử vào cuối mảng
daysOfWeek.push("Sat");

// 3. Thêm phần tử vào đầu mảng
daysOfWeek.unshift("Sun");

// 4. Duyệt mảng bằng vòng lặp for
document.write("<h2>1. Duyệt mảng daysOfWeek</h2>");
document.write("<p>");
for (var i = 0; i < daysOfWeek.length; i++) {
    document.write(daysOfWeek[i] + " ");
}
document.write("</p>");

// 5. Kết hợp if/else và for để tạo bảng lịch tháng 30 ngày, bắt đầu từ Chủ nhật
document.write("<h2>2. Bảng lịch tháng 30 ngày (bắt đầu từ Chủ nhật)</h2>");
document.write("<table>");
document.write("<tr>");

for (var i = 0; i < daysOfWeek.length; i++) {
    var day;
    if (daysOfWeek[i].length < 4) {
        day = daysOfWeek[i];
    } else {
        day = "<em>" + daysOfWeek[i] + "</em>";
    }
    document.write("<th>" + day + "</th>");
}

document.write("</tr>");

// In 30 ngày vào bảng (7 cột mỗi hàng)
for (var date = 1; date <= 30; date++) {
    // Bắt đầu hàng mới vào Chủ nhật (ngày 1, 8, 15, 22, 29)
    if ((date - 1) % 7 === 0) {
        document.write("<tr>");
    }

    document.write("<td>" + date + "</td>");

    // Đóng hàng vào Thứ Bảy hoặc ngày cuối cùng của tháng
    if (date % 7 === 0 || date === 30) {
        // Thêm ô trống cho đủ 7 cột ở tuần cuối nếu cần
        if (date === 30) {
            var remaining = 7 - (30 % 7);
            for (var empty = 0; empty < remaining; empty++) {
                document.write("<td></td>");
            }
        }
        document.write("</tr>");
    }
}

document.write("</table>");
