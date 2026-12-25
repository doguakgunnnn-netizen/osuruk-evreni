
(() => {
    const root = document.documentElement;
    const themeInputs = document.querySelectorAll('input[name="theme"]');

    const themes = ["light", "dark", "dim"];

    function applyTheme(theme) {
        if (!themes.includes(theme)) theme = "light";

        root.dataset.theme = theme;

        themeInputs.forEach(input => {
            input.checked = input.value === theme;
        });

        const colors = {
            light: "#e8e8e9",
            dark: "#111318",
            dim: "#25282d"
        };

        document.querySelector('meta[name="theme-color"]')
            ?.setAttribute("content", colors[theme]);
    }

    // Restore saved theme BEFORE user interaction.
    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("osuruk-theme") || "light";
    } catch (error) {
        console.warn("Could not read saved theme:", error);
    }

    applyTheme(savedTheme);

    themeInputs.forEach(input => {
        input.addEventListener("change", () => {
            if (!input.checked) return;

            applyTheme(input.value);

            try {
                localStorage.setItem("osuruk-theme", input.value);
            } catch (error) {
                console.warn("Could not save theme:", error);
            }
        });
    });
})();
