// Drop the coal and navy entries from the theme menu.
function removeThemes() {
    for (const id of ["mdbook-theme-coal", "mdbook-theme-navy"]) {
        const button = document.getElementById(id);
        if (button && button.parentElement) {
            button.parentElement.remove();
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", removeThemes);
} else {
    removeThemes();
}
