const programContainer = document.getElementById("programs");

// MUST MATCH SQMOStaff_land.js STORAGE KEY
const STORAGE_KEY = "programGroups";

// Load data from admin system
let programGroups = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Render programs
function renderPrograms() {

    programContainer.innerHTML = "";

    programGroups.forEach((group) => {

        const wrapper = document.createElement("div");
        wrapper.className = "program-wrapper";

        const btn = document.createElement("button");
        btn.className = "program_btn";

        // display multiple programs inside one button
        btn.innerHTML = group.programs
            .map(p => `<div>${p}</div>`)
            .join("");

        // redirect on click (unchanged behavior)
        btn.onclick = () => {
            window.location.href = "Login_page.html";
        };

        wrapper.appendChild(btn);
        programContainer.appendChild(wrapper);
    });
}

// initial render
renderPrograms();

/*
  LIVE SYNC FIX:
  updates Landing Page when SQMOStaff_land updates localStorage
*/
window.addEventListener("storage", () => {
    programGroups = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    renderPrograms();
});