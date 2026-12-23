// Drop the coal, navy and rust entries from the theme menu.
function removeThemes() {
    for (const id of ["mdbook-theme-coal", "mdbook-theme-navy", "mdbook-theme-rust"]) {
        const button = document.getElementById(id);
        if (button && button.parentElement) {
            button.parentElement.remove();
        }
    }
}

// Fill the home-page status row from the repository instead of hardcoding it.
async function fillLatestImage() {
    const cell = document.getElementById("latest-image");
    if (!cell) {
        return;
    }
    try {
        const response = await fetch(
            "https://api.github.com/repos/maakiopus/pipa-alarm/releases/latest",
            { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!response.ok) {
            return;
        }
        const release = await response.json();
        const name = release.name || release.tag_name;
        if (name) {
            cell.textContent = name;
        }
    } catch (error) {
        // Keep the static fallback when the API is unreachable.
    }
}

function onReady() {
    removeThemes();
    fillLatestImage();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
} else {
    onReady();
}
