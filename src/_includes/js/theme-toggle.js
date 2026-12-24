(() => {
    const themeToggle = document.getElementById("theme-toggle");
    const localTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const effectiveTheme = localTheme === "dark" || localTheme === "light"
        ? localTheme
        : systemDark ? "dark" : "light";

    themeToggle.checked = effectiveTheme === "dark";

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute("data-theme")
            || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        const newTheme = currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    }

    themeToggle.addEventListener("click", toggleTheme);
})();