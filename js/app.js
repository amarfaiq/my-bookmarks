
let bookmarks = [];

const directory = document.getElementById("directory");
const searchInput = document.getElementById("searchInput");

async function loadBookmarks() {
  try {
    const response = await fetch("./data/bookmarks.json");

    if (!response.ok) {
      throw new Error("Could not load bookmarks.");
    }

    bookmarks = await response.json();
    renderBookmarks(bookmarks);

  } catch (error) {
    directory.innerHTML = "<p>Unable to load bookmarks. Please try again later.</p>";
    console.error(error);
  }
}

function renderBookmarks(items) {
  directory.innerHTML = "";

  const activeBookmarks = items.filter(item =>
    item.Status === "Active"
  );

  const categories = [...new Set(
    activeBookmarks.map(item => item.Category || "Other")
  )].sort();

  if (categories.length === 0) {
    directory.innerHTML = "<p>No bookmarks found.</p>";
    return;
  }

  categories.forEach(category => {
    const section = document.createElement("div");
    section.className = "category";

    const heading = document.createElement("h2");
    heading.textContent = category;

    const list = document.createElement("ul");

    activeBookmarks
      .filter(item => (item.Category || "Other") === category)
      .forEach(item => {
        const li = document.createElement("li");
        const link = document.createElement("a");

        link.href = item.URL;
        link.textContent = item.Name;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        li.appendChild(link);
        list.appendChild(li);
      });

    section.appendChild(heading);
    section.appendChild(list);
    directory.appendChild(section);
  });
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();

  const filtered = bookmarks.filter(item =>
    item.Status === "Active" &&
    [
      item.Name,
      item.Category,
      item.Description
    ].join(" ").toLowerCase().includes(query)
  );

  renderBookmarks(filtered);
});

loadBookmarks();
