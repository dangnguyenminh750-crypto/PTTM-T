$(function () {
    // 1. Chọn tất cả trường password (theo hướng dẫn PDF có thể comment dòng này sau khi thử)
    // $(':password').css('background-color', 'yellow');

    // 2. Chọn các phần tử con ở vị trí bội số thứ 4 trong form
    $('form :nth-child(4n)').css('background-color', 'yellow');

    // 3. Chọn các thẻ label có chứa từ "word" và đổi màu chữ thành đen
    $('label:contains("word")').css("color", "black");
});
