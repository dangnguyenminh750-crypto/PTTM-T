// Khởi tạo mảng chứa các đối tượng quốc gia
var countries = [
    {
        name: "Canada",
        continent: "North America",
        capital: "Ottawa",
        iso: "CA"
    },
    {
        name: "Vietnam",
        continent: "Asia",
        capital: "Hanoi",
        iso: "VN"
    },
    {
        name: "France",
        continent: "Europe",
        capital: "Paris",
        iso: "FR"
    }
];

// 1. Duyệt mảng đối tượng bằng vòng lặp for và biến tạm
document.write("<h2>1. Danh sách tên quốc gia</h2>");
for (var i = 0; i < countries.length; i++) {
    var c = countries[i];
    document.write(c.name);
    document.write("<br>");
}

// 2. Truy cập thuộc tính bằng bracket notation và biến
document.write("<h2>2. Truy cập thuộc tính bằng bracket notation</h2>");
var temp = "name";
for (var i = 0; i < countries.length; i++) {
    var c = countries[i];
    document.write(c[temp] + " - " + c["capital"]);
    document.write("<br>");
}

// 3. Duyệt tất cả thuộc tính của từng đối tượng bằng for...in
document.write("<h2>3. Chi tiết từng quốc gia (for...in)</h2>");
for (var i = 0; i < countries.length; i++) {
    var c = countries[i];

    document.write("<div class='box'>");
    document.write("<img src='flags/" + c.iso + ".png' alt='" + c.name + " flag' class='boxImg' onerror=\"this.style.display='none'\">");

    for (var propertyName in c) {
        document.write("<strong>");
        document.write(propertyName + ": ");
        document.write("</strong>");

        document.write(c[propertyName]);
        document.write("<br>");
    }

    document.write("</div>");
}
