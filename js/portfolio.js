"use strict";

const portfolioList = document.getElementById("portfolio-list");

const searchInput = document.getElementById("portfolio-search");
const categoryInput = document.getElementById("portfolio-category");
const sortInput = document.getElementById("portfolio-sort");

const resetButton = document.getElementById("portfolio-reset");
const resultCount = document.getElementById("portfolio-count");
const emptyMessage = document.getElementById("portfolio-empty");

// Collect existing project entries.

const projects = Array.from(
    portfolioList.querySelectorAll(".archive__item")
).map((element, index) => {

    const title = element
        .querySelector(".archive__item-title")
        .textContent.trim();

    const categories = (
        element.dataset.category || ""
    ).toLowerCase().split(/\s+/);

    const keywords = element.dataset.keywords || "";

    const date = element.dataset.date || "";

    const searchText = [
        title,
        element.textContent,
        categories.join(" "),
        keywords,
        date
    ].join(" ").toLowerCase();

    return {
        element,
        index,
        title,
        categories,
        date,
        searchText
    };
});


// Search and filter projects.

function filterProjects() {

    const query = searchInput.value
        .toLowerCase()
        .trim();

    const words = query
        .split(/\s+/)
        .filter(Boolean);

    const category = categoryInput.value;

    return projects.filter(project => {

        const matchesSearch = words.every(word =>
            project.searchText.includes(word)
        );

        const matchesCategory =
            category === "all" ||
            project.categories.includes(category);

        return matchesSearch && matchesCategory;
    });
}


// Sort projects.

function sortProjects(filteredProjects) {

    const sortMethod = sortInput.value;

    return [...filteredProjects].sort((a, b) => {

        switch (sortMethod) {

            case "newest":
                return b.date.localeCompare(a.date)
                    || a.index - b.index;

            case "oldest":
                return a.date.localeCompare(b.date)
                    || a.index - b.index;

            case "az":
                return a.title.localeCompare(b.title);

            case "za":
                return b.title.localeCompare(a.title);

            case "featured":
            default:
                return a.index - b.index;
        }

    });
}


// Update the displayed portfolio.

function updatePortfolio() {

    const filteredProjects = filterProjects();

    const sortedProjects = sortProjects(filteredProjects);

    // Hide all existing projects.

    projects.forEach(project => {
        project.element.hidden = true;
    });

    // Display matching projects in the selected order.

    sortedProjects.forEach(project => {

        project.element.hidden = false;

        portfolioList.appendChild(project.element);

    });

    // Update results counter.

    resultCount.textContent =
        `Showing ${sortedProjects.length} of ${projects.length} projects`;

    // Display message if nothing matches.

    emptyMessage.hidden = sortedProjects.length !== 0;

}


// Event listeners.

searchInput.addEventListener("input", updatePortfolio);

categoryInput.addEventListener("change", updatePortfolio);

sortInput.addEventListener("change", updatePortfolio);


// Reset controls.

resetButton.addEventListener("click", () => {

    searchInput.value = "";
    categoryInput.value = "all";
    sortInput.value = "featured";

    updatePortfolio();

    searchInput.focus();

});


// Initial rendering.

updatePortfolio();