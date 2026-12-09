// 1. Hiển thị năm hiện tại ở phần chân trang
var yearElement = document.getElementById("currentYear");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 2. Accordion: nhấn vào từng Lab để mở/thu gọn chi tiết bên trong
var labToggles = document.querySelectorAll(".lab-toggle");
for (var i = 0; i < labToggles.length; i++) {
    labToggles[i].addEventListener("click", function () {
        var card = this.parentNode;
        var isOpen = card.classList.contains("is-open");

        if (isOpen) {
            card.classList.remove("is-open");
            this.setAttribute("aria-expanded", "false");
            var badgeClose = this.querySelector(".badge");
            if (badgeClose) {
                badgeClose.textContent = "Mở chi tiết";
            }
        } else {
            card.classList.add("is-open");
            this.setAttribute("aria-expanded", "true");
            var badgeOpen = this.querySelector(".badge");
            if (badgeOpen) {
                badgeOpen.textContent = "Thu gọn";
            }
        }
    });
}

// Cập nhật nhãn badge ban đầu cho Lab đang mở mặc định
var initialOpenBadge = document.querySelector(".lab-card.is-open .badge");
if (initialOpenBadge) {
    initialOpenBadge.textContent = "Thu gọn";
}

// 3. Thanh điều hướng nhanh: cuộn tới mục và tự mở Lab tương ứng
var navPills = document.querySelectorAll(".nav-pill[data-target]");
for (var i = 0; i < navPills.length; i++) {
    navPills[i].addEventListener("click", function () {
        var targetId = this.getAttribute("data-target");
        var targetEl = document.getElementById(targetId);
        if (!targetEl) {
            return;
        }

        if (targetEl.classList.contains("lab-card") && !targetEl.classList.contains("is-open")) {
            targetEl.classList.add("is-open");
            var toggle = targetEl.querySelector(".lab-toggle");
            if (toggle) {
                toggle.setAttribute("aria-expanded", "true");
                var badge = toggle.querySelector(".badge");
                if (badge) {
                    badge.textContent = "Thu gọn";
                }
            }
        }

        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

// 4. Lọc nhanh danh sách bài tập theo từ khóa tìm kiếm
var searchInput = document.getElementById("exerciseSearch");
if (searchInput) {
    searchInput.addEventListener("input", function () {
        var keyword = searchInput.value.toLowerCase().trim();
        var cards = document.querySelectorAll(".lab-card");
        var totalVisible = 0;

        for (var i = 0; i < cards.length; i++) {
            var items = cards[i].querySelectorAll(".exercise-grid li");
            var cardVisibleCount = 0;

            for (var j = 0; j < items.length; j++) {
                var text = items[j].textContent.toLowerCase();
                if (keyword === "" || text.indexOf(keyword) !== -1) {
                    items[j].style.display = "";
                    cardVisibleCount++;
                    totalVisible++;
                } else {
                    items[j].style.display = "none";
                }
            }

            if (cardVisibleCount > 0) {
                cards[i].style.display = "";
                if (keyword !== "") {
                    cards[i].classList.add("is-open");
                    var toggle = cards[i].querySelector(".lab-toggle");
                    if (toggle) {
                        toggle.setAttribute("aria-expanded", "true");
                    }
                }
            } else {
                cards[i].style.display = "none";
            }
        }

        var noResultsMsg = document.getElementById("noResultsMsg");
        if (noResultsMsg) {
            noResultsMsg.style.display = totalVisible === 0 ? "block" : "none";
        }
    });
}

// 5. Hiệu ứng bầu trời sao lấp lánh và sao băng trên Canvas
(function initStarfield() {
    var canvas = document.getElementById("starfield");
    if (!canvas || !canvas.getContext) {
        return;
    }

    var ctx = canvas.getContext("2d");
    var stars = [];
    var shootingStars = [];
    var width = 0;
    var height = 0;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        createStars();
    }

    function createStars() {
        stars = [];
        var count = Math.min(180, Math.floor((width * height) / 8500));
        for (var i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.5 + 0.4,
                alpha: Math.random() * 0.7 + 0.2,
                speed: (Math.random() * 0.015 + 0.005) * (Math.random() < 0.5 ? 1 : -1)
            });
        }
    }

    function spawnShootingStar() {
        shootingStars.push({
            x: Math.random() * width * 0.8,
            y: Math.random() * height * 0.35,
            length: Math.random() * 70 + 50,
            speed: Math.random() * 6 + 7,
            opacity: 1
        });
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        // Vẽ các ngôi sao lấp lánh
        for (var i = 0; i < stars.length; i++) {
            var s = stars[i];
            s.alpha += s.speed;
            if (s.alpha > 0.95 || s.alpha < 0.15) {
                s.speed = -s.speed;
            }

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(226, 232, 240, " + s.alpha.toFixed(2) + ")";
            ctx.fill();
        }

        // Vẽ sao băng ngẫu nhiên
        if (Math.random() < 0.008 && shootingStars.length < 2) {
            spawnShootingStar();
        }

        for (var j = shootingStars.length - 1; j >= 0; j--) {
            var sh = shootingStars[j];
            ctx.beginPath();
            ctx.moveTo(sh.x, sh.y);
            ctx.lineTo(sh.x - sh.length, sh.y - sh.length * 0.45);
            ctx.strokeStyle = "rgba(125, 211, 252, " + sh.opacity.toFixed(2) + ")";
            ctx.lineWidth = 1.6;
            ctx.stroke();

            sh.x += sh.speed;
            sh.y += sh.speed * 0.45;
            sh.opacity -= 0.018;

            if (sh.opacity <= 0) {
                shootingStars.splice(j, 1);
            }
        }

        window.requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
})();
