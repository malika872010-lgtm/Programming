document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("theme-toggle");
    const root = document.documentElement;

    let currentTheme = "light";

    try {
        currentTheme = localStorage.getItem("site-theme") || "light";
    } catch (error) {
        currentTheme = "light";
    }

    function applyTheme(theme) {

        const isDark = theme === "dark";

        root.classList.toggle("dark-mode", isDark);

        if (button) {
            button.textContent = isDark
                ? "☀️ الوضع النهاري"
                : "🌙 الوضع الليلي";

            button.setAttribute("aria-pressed", String(isDark));

            button.setAttribute(
                "aria-label",
                isDark ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي"
            );
        }
    }

    applyTheme(currentTheme);

    if (button) {

        button.addEventListener("click", function () {

            currentTheme = root.classList.contains("dark-mode")
                ? "light"
                : "dark";

            applyTheme(currentTheme);

            try {
                localStorage.setItem("site-theme", currentTheme);
            } catch (error) {}

        });

    }

});