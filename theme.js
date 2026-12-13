const THEMES = {
    modern: {
        absent: "#2b2b2b",
        present: "#b59f3b",
        presentText: "white",
        correct: "#538d4e"
    },
    xmas: {
        absent: "#1a3a8f",
        present: "gold",
        presentText: "black",
        correct: "green"
    }
};

const THEME_LIST = [
    {theme: "modern", name: "Modern"},
    {theme: "xmas", name: "Christmas"}
];

let currentTheme = "modern";

function applyTheme(theme) {
    currentTheme = theme;
    const th = THEMES[theme];

    document.querySelectorAll(".absent").forEach(el => {
        el.style.backgroundColor = th.absent;
        document.documentElement.style.setProperty("--absent-color", th.absent);
    });

    document.querySelectorAll(".present").forEach(el => {
        el.style.backgroundColor = th.present;
        el.style.color = th.presentText;
    });
    
    document.documentElement.style.setProperty("--present-color", th.present);
    document.documentElement.style.setProperty("--present-text-color", th.presentText);
    
    document.querySelectorAll(".correct").forEach(el => {
        el.style.backgroundColor = th.correct;
        document.documentElement.style.setProperty("--correct-color", th.correct);
    });

    buildThemeMenuItems();
}

function buildThemeMenuItems() {
    const grid = document.getElementById("themeMenuGrid");
    if (!grid) return;
    grid.innerHTML = THEME_LIST.map(t => `
        <button class="theme-item${t.theme === currentTheme ? " active" : ""}"
                onclick="selectTheme('${t.theme}')">
            ${t.name}
        </button>
    `).join("");
}

function openThemeMenu() {
    buildThemeMenuItems();
    document.getElementById("themeOverlay").style.display = "flex";
}

function closeThemeMenu() {
    document.getElementById("themeOverlay").style.display = "none";
}

function selectTheme(theme) {
    applyTheme(theme);
    closeThemeMenu();
}

document.getElementById("themeBtn").addEventListener("click", openThemeMenu);

applyTheme("modern");
