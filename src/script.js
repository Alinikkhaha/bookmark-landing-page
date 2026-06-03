const sidebarBtn = document.querySelector(".sidebar-btn");
const closeSidebar = document.querySelector(".closeSidebar");
const sidebar = document.querySelector(".sidebar");
const bookmarks_box = document.querySelector(".bookmarks-box");
const list_of_bookmarks = document.querySelectorAll(".list-of-bookmarks");
const inpEmail = document.querySelector(".inpEmail");
const errorMessage = document.querySelector(".errorMessage");
const errorIcon = document.querySelector(".errorIcon");

sidebarBtn.addEventListener("click", () => {
  sidebar.classList.remove("hidden");
});

closeSidebar.addEventListener("click", () => {
  sidebar.classList.add("hidden");
});

const featureArr = [
  {
    id: 1,
    title: "Simple Bookmarking",
    image: "illustration-features-tab-1.svg",
    name: "Bookmark in one click",
    description:
      "Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favorite sites.",
  },
  {
    id: 2,
    title: "Speedy Searching",
    image: "illustration-features-tab-2.svg",
    name: "Intelligent search",
    description:
      "Our power search feature will help you find saved sites in no time at all. No need to trawl thorough all of your bookmarks.",
  },
  {
    id: 3,
    title: "Easy Sharing",
    image: "illustration-features-tab-3.svg",
    name: "Share your bookmarks",
    description:
      "Easily share your bookmarks and collections with others. Create a Sharable link that you can send at the click of a button",
  },
];
loadTab(featureArr[0]);

document.addEventListener("click", (e) => {
  if (
    !e.target.parentElement.classList.contains("accordion-item") &&
    !e.target.classList.contains("accordion-item")
  ) {
    return;
  }

  const nextElement = e.target.nextElementSibling;
  const parentEl = e.target.parentElement;

  if (nextElement.classList.contains("max-h-0")) {
    parentEl.classList.add("gap-8");
    nextElement.classList.replace(
      "max-h-0",
      `max-h-[${nextElement.scrollHeight}px]`,
    );
    e.target.classList.replace("after:rotate-90", "after:rotate-270");
  } else {
    parentEl.classList.remove("gap-8");
    nextElement.classList.replace(
      `max-h-[${nextElement.scrollHeight}px]`,
      "max-h-0",
    );
    e.target.classList.replace("after:rotate-270", "after:rotate-90");
  }
});

function loadTab(name) {
  bookmarks_box.innerHTML = "";
  bookmarks_box.innerHTML += featureTab(name);
  list_of_bookmarks.forEach((e) =>
    e.textContent.trim() == name.title
      ? e.classList.add("before:bg-[hsl(0,94%,66%)]")
      : e,
  );
}

function featureTab(e, name) {
  return `
    <div
      class="flex justify-center relative before:absolute before:left-0 before:top-10 before:rounded-tr-full before:rounded-br-full before:-z-10 before:w-[300px] before:bg-indigo-600 before:h-56 md:before:w-[400px] md:before:h-72 "
      >
          <img
            src="../images/${e.image}"
            class="w-80 md:w-130 z-10 md:pl-24 md:pb-10 md:h-80 ${e.id == 2 || e.id == 3 ? "md:h-87.5" : ""}"
            alt="${e.name} logo"
          />
        </div>
        <div
          class="text-center md:text-left w-96 mx-auto flex flex-col items-center md:items-start gap-5 md:gap-8 px-10 md:px-0 md:px-12 lg:px-0"
        >
          <h1 class="text-2xl md:text-2xl lg:text-3xl font-medium text-[hsl(229,31%,21%)]">
            ${e.name}
          </h1>
          <p class="text-[hsl(0,3%,61%)] ">
            ${e.description}
          </p>
          <button
            class="px-3 py-2 rounded-sm md:self-start cursor-pointer text-white bg-[hsl(231,69%,60%)]"
          >
            More Info
          </button>
        </div>
  `;
}

list_of_bookmarks.forEach((item) => {
  item.addEventListener("click", (e) => {
    list_of_bookmarks.forEach((e) =>
      e.classList.remove("before:bg-[hsl(0,94%,66%)]"),
    );
    item.classList.add("before:bg-[hsl(0,94%,66%)]");

    const filterName = featureArr.filter(
      (f) => f.title == e.target.textContent.trim(),
    );
    loadTab(filterName[0]);
  });
});

inpEmail.addEventListener("blur", (e) => {
  if (e.target.value.trim() == "") return;

  const validateEmail =
    /^(?=.{1,254}$)(?=.{1,64}@)(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/i;

  if (!validateEmail.test(e.target.value)) {
    errorMessage.classList.remove("hidden");
    errorIcon.classList.remove("hidden");
  } else {
    errorMessage.classList.add("hidden");
    errorIcon.classList.add("hidden");
  }
});
