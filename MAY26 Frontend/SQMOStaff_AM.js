const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const programSelect = document.getElementById("programSelect");

const accountListAccreditor = document.getElementById("accountListAccreditor");
const accountListSQMO = document.getElementById("accountListSQMO");

const addAccountBtnAccreditor = document.getElementById("addAccountBtnAccreditor");
const addAccountBtnSQMO = document.getElementById("addAccountBtnSQMO");

const accountModal = document.getElementById("accountModal");

const modalName = document.getElementById("modalName");
const modalEmail1 = document.getElementById("modalEmail1");
const modalEmail2 = document.getElementById("modalEmail2");
const modalRole = document.getElementById("modalRole");

const saveModal = document.getElementById("saveModal");
const cancelModal = document.getElementById("cancelModal");

let selectedProgram = "";

/* =========================
   SIDEBAR (RESTORED ORIGINAL)
========================= */

menuBtn.onclick = () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
};

overlay.onclick = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
};

document.querySelectorAll("#menu a").forEach(link => {
    link.onclick = () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    };
});

/* =========================
   PROGRAM SYNC
========================= */

function loadProgramOptions() {
    programSelect.innerHTML = `<option disabled selected>Program</option>`;

    const groups = JSON.parse(localStorage.getItem("programGroups")) || [];

    groups.forEach(group => {
        const option = document.createElement("option");
        option.textContent = group.programs.join(" / ");
        programSelect.appendChild(option);
    });
}

loadProgramOptions();

window.addEventListener("storage", (e) => {
    if (e.key === "programGroups") {
        loadProgramOptions();
    }
});

/* =========================
   OPEN MODAL
========================= */

addAccountBtnAccreditor.onclick = () => {
    selectedProgram =
        programSelect.selectedIndex > 0
            ? programSelect.options[programSelect.selectedIndex].text
            : "";

    if (!selectedProgram) {
        alert("Select Program");
        return;
    }

    accountModal.classList.add("active");
};

addAccountBtnSQMO.onclick = () => {
    selectedProgram = "";
    accountModal.classList.add("active");
};

/* =========================
   CLOSE MODAL
========================= */

cancelModal.onclick = () => {
    accountModal.classList.remove("active");
    clearModal();
};

/* =========================
   CLEAR MODAL
========================= */

function clearModal() {
    modalName.value = "";
    modalEmail1.value = "";
    modalEmail2.value = "";
    modalRole.value = "accreditor";
}

/* =========================
   SAVE ACCOUNT
========================= */

saveModal.onclick = () => {
    const name = modalName.value.trim();
    const email1 = modalEmail1.value.trim();
    const email2 = modalEmail2.value.trim();
    const role = modalRole.value;

    if (!name || !email1 || !email2) {
        alert("Complete all fields");
        return;
    }

    const isAccreditor = role === "accreditor";

    const newItem = createItem(
        name,
        isAccreditor ? "tag-accreditor" : "tag-xuadmin",
        isAccreditor
            ? selectedProgram + " • " + email1 + " | " + email2
            : email1 + " | " + email2
    );

    /* ORIGINAL BEHAVIOR */
    if (selectedProgram !== "") {
        accountListAccreditor.prepend(newItem);
    } else {
        accountListSQMO.prepend(newItem);
    }

    saveAccounts();
    clearModal();
    accountModal.classList.remove("active");
};

/* =========================
   CREATE ITEM
========================= */

function createItem(name, type, extra = "") {
    const li = document.createElement("li");
    li.className = "account-item";

    li.innerHTML = `
        <div class="avatar">${name.slice(0, 2).toUpperCase()}</div>

        <div class="account-email">
            <div>${name}</div>

            ${extra ? `
            <small style="display:block;font-size:11px;color:#666;margin-top:4px;">
                ${extra}
            </small>` : ""}
        </div>

        <span class="account-tag ${type}">
            ${type === "tag-accreditor" ? "Accreditor" : "XU Admin"}
        </span>

        <button class="btn-remove">✕</button>
    `;

    li.querySelector(".btn-remove").onclick = () => {
        li.remove();
        saveAccounts();
    };

    return li;
}

/* =========================
   SAVE TO LOCAL STORAGE
========================= */

function saveAccounts() {
    const accreditorAccounts = [];
    const sqmoAccounts = [];

    document.querySelectorAll("#accountListAccreditor .account-item").forEach(item => {
        accreditorAccounts.push({
            name: item.querySelector(".account-email div").textContent,
            extra: item.querySelector("small") ? item.querySelector("small").textContent : ""
        });
    });

    document.querySelectorAll("#accountListSQMO .account-item").forEach(item => {
        sqmoAccounts.push({
            name: item.querySelector(".account-email div").textContent,
            extra: item.querySelector("small") ? item.querySelector("small").textContent : ""
        });
    });

    localStorage.setItem("accreditorAccounts", JSON.stringify(accreditorAccounts));
    localStorage.setItem("sqmoAccounts", JSON.stringify(sqmoAccounts));
}

/* =========================
   LOAD FROM LOCAL STORAGE
========================= */

function loadAccounts() {
    (JSON.parse(localStorage.getItem("accreditorAccounts")) || []).forEach(acc => {
        accountListAccreditor.appendChild(
            createItem(acc.name, "tag-accreditor", acc.extra)
        );
    });

    (JSON.parse(localStorage.getItem("sqmoAccounts")) || []).forEach(acc => {
        accountListSQMO.appendChild(
            createItem(acc.name, "tag-sqmo", acc.extra)
        );
    });
}

loadAccounts();

/* =========================
   SORT SYSTEM (UNCHANGED)
========================= */

let accreditorMode = "recent";
let sqmoMode = "recent";

function renderList(listId, mode) {
    const list = document.getElementById(listId);
    let items = [...list.children];

    if (mode === "az") {
        items.sort((a, b) =>
            a.querySelector(".account-email div").textContent
                .toLowerCase()
                .localeCompare(
                    b.querySelector(".account-email div").textContent.toLowerCase()
                )
        );
    }

    if (mode === "za") {
        items.sort((a, b) =>
            b.querySelector(".account-email div").textContent
                .toLowerCase()
                .localeCompare(
                    a.querySelector(".account-email div").textContent.toLowerCase()
                )
        );
    }

    if (mode === "recent") {
        items = [...list.children];
    }

    list.innerHTML = "";
    items.forEach(i => list.appendChild(i));
}

/* ACCREDITOR SORT */
document.getElementById("sortBtnAccreditor").onclick = () => {
    accreditorMode =
        accreditorMode === "recent" ? "az"
        : accreditorMode === "az" ? "za"
        : "recent";

    renderList("accountListAccreditor", accreditorMode);

    document.getElementById("sortBtnAccreditor").textContent =
        accreditorMode === "recent" ? "Recent"
        : accreditorMode === "az" ? "A-Z"
        : "Z-A";
};

/* SQMO SORT */
document.getElementById("sortBtnSQMO").onclick = () => {
    sqmoMode =
        sqmoMode === "recent" ? "az"
        : sqmoMode === "az" ? "za"
        : "recent";

    renderList("accountListSQMO", sqmoMode);

    document.getElementById("sortBtnSQMO").textContent =
        sqmoMode === "recent" ? "Recent"
        : sqmoMode === "az" ? "A-Z"
        : "Z-A";
};