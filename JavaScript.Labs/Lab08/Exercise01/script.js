// Biến lưu trạng thái giả lập hiện tại (mặc định là đang bật)
var isJsEnabled = true;

// Hàm chuyển đổi giữa hai trạng thái Enabled và Disabled
function toggleJavaScript() {
    var statusBox = document.getElementById("statusBox");
    var statusIcon = document.getElementById("statusIcon");
    var statusTitle = document.getElementById("statusTitle");
    var statusMessage = document.getElementById("statusMessage");
    var toggleBtn = document.getElementById("toggleBtn");

    // Đảo ngược trạng thái hiện tại
    isJsEnabled = !isJsEnabled;

    if (isJsEnabled) {
        statusBox.className = "status-box enabled";
        statusIcon.innerHTML = "&#10004;";
        statusTitle.innerHTML = "JavaScript Enabled";
        statusMessage.innerHTML = "JavaScript đang hoạt động bình thường.";
        toggleBtn.innerHTML = "Chuyển sang JavaScript Disabled";
    } else {
        statusBox.className = "status-box disabled";
        statusIcon.innerHTML = "&#10006;";
        statusTitle.innerHTML = "JavaScript Disabled";
        statusMessage.innerHTML = "JavaScript đang bị tắt (trong chế độ giả lập).";
        toggleBtn.innerHTML = "Chuyển sang JavaScript Enabled";
    }
}
