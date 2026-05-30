const STORAGE_KEY = "zeptoBinBuddySeenWelcome";

const rows = [
  { title: "WHITE",  prefix: "WHT", className: "white",  titleClass: "white-title"  },
  { title: "GREEN",  prefix: "GRN", className: "green",  titleClass: "green-title"  },
  { title: "BLUE",   prefix: "BLU", className: "blue",   titleClass: "blue-title"   },
  { title: "YELLOW", prefix: "YLW", className: "yellow", titleClass: "yellow-title" },
  { title: "RED",    prefix: "RED", className: "red",    titleClass: "red-title"    }
];

const welcomeScreen = document.getElementById("welcomeScreen");
const appScreen = document.getElementById("appScreen");
const enterBtn = document.getElementById("enterBtn");
const rowsContainer = document.getElementById("rows");
const toast = document.getElementById("toast");

function showScreen(screenName) {
  welcomeScreen.classList.remove("active");
  appScreen.classList.remove("active");

  if (screenName === "welcome") {
    welcomeScreen.classList.add("active");
  } else {
    appScreen.classList.add("active");
  }
}

function showToast(message, colorClass) {
  toast.className = "";
  toast.id = "toast";
  toast.textContent = message;
  toast.classList.add(colorClass, "show");

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1500);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.focus();
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
}

function renderRows() {
  rowsContainer.innerHTML = "";

  rows.forEach(row => {
    const rowDiv = document.createElement("div");
    rowDiv.className = "row";

    const title = document.createElement("div");
    title.className = `row-title ${row.titleClass}`;
    title.textContent = row.title;

    const buttons = document.createElement("div");
    buttons.className = "buttons";

    for (let i = 1; i <= 9; i++) {
      const code = `${row.prefix}_${i}`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `bin-btn ${row.className}`;
      btn.textContent = code;

      btn.addEventListener("click", async () => {
        await copyText(code);
        showToast(`Copied ${code}`, row.className);
      });

      buttons.appendChild(btn);
    }

    rowDiv.appendChild(title);
    rowDiv.appendChild(buttons);
    rowsContainer.appendChild(rowDiv);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const seenWelcome = localStorage.getItem(STORAGE_KEY) === "1";

  renderRows();

  if (seenWelcome) {
    showScreen("app");
  } else {
    showScreen("welcome");
  }

  enterBtn.addEventListener("click", () => {
    localStorage.setItem(STORAGE_KEY, "1");
    showScreen("app");
  });
});