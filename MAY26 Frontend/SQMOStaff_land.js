let isAdmin = false;

const programContainer = document.getElementById("programs");
const adminModeBtn = document.getElementById("adminModeBtn");

const modal = document.getElementById("programModal");
const modalTitle = document.getElementById("modalTitle");

const saveBtn = document.getElementById("saveProgram");
const cancelBtn = document.getElementById("cancelProgram");

const modalListContainer =
document.getElementById("modalDynamicList");


// DELETE MODAL
const deleteModal =
document.getElementById("deleteModal");

const confirmDeleteBtn =
document.getElementById("confirmDelete");

const cancelDeleteBtn =
document.getElementById("cancelDelete");

const deletePreview =
document.getElementById("deleteProgramPreview");


let deleteIndex = null;

let programGroups =
JSON.parse(
localStorage.getItem("programGroups")
) || [];

let editIndex = null;


// =====================
// SAVE STORAGE
// =====================
function savePrograms(){

    localStorage.setItem(
        "programGroups",
        JSON.stringify(programGroups)
    );
}


// =====================
// OPEN EDIT MODAL
// =====================
function openModal(index=null){

    modal.classList.add("active");

    editIndex=index;

    modalListContainer.innerHTML="";

    if(index===null){

        modalTitle.textContent=
        "Add Programs";

        addInputField("");

    }else{

        modalTitle.textContent=
        "Edit Programs";

        programGroups[index]
        .programs
        .forEach(p=>{

            addInputField(p);

        });
    }
}


// =====================
// CLOSE EDIT MODAL
// =====================
function closeModal(){

    modal.classList.remove("active");

    modalListContainer.innerHTML="";
}


// =====================
// OPEN DELETE MODAL
// =====================
function openDeleteModal(index){

    deleteIndex=index;

    deletePreview.innerHTML="";

    programGroups[index]
    .programs
    .forEach(program=>{

        const div=
        document.createElement("div");

        div.className=
        "previewItem";

        div.textContent=
        program;

        deletePreview
        .appendChild(div);

    });

    deleteModal.classList.add(
        "active"
    );
}


// =====================
// CLOSE DELETE MODAL
// =====================
function closeDeleteModal(){

    deleteModal.classList.remove(
        "active"
    );

    deletePreview.innerHTML="";

    deleteIndex=null;
}


// =====================
// ADD INPUT FIELD
// =====================
function addInputField(value=""){

    const row=
    document.createElement("div");

    row.className=
    "modal-row";

    const input=
    document.createElement("input");

    input.type="text";

    input.value=value;

    input.placeholder=
    "Enter program name";


    const removeBtn=
    document.createElement(
        "button"
    );

    removeBtn.textContent="X";

    removeBtn.className=
    "deleteBtn";


    removeBtn.onclick=()=>{

        row.remove();

    };


    row.appendChild(input);

    row.appendChild(removeBtn);

    modalListContainer
    .appendChild(row);

}


// =====================
// RENDER BUTTONS
// =====================
function renderPrograms(){

    programContainer.innerHTML="";


    programGroups.forEach(
    (group,gIndex)=>{

        const wrapper=
        document.createElement(
            "div"
        );

        wrapper.className=
        "program-wrapper";


        const btn=
        document.createElement(
            "button"
        );

        btn.className=
        "program_btn";


        btn.innerHTML=
        group.programs
        .map(p=>`<div>${p}</div>`)
        .join("");


        btn.onclick=()=>{

            window.location.href=
            "SQMOStaff_report.html";

        };


        wrapper.appendChild(btn);


        if(isAdmin){

            const controls=
            document.createElement(
                "div"
            );

            controls.className=
            "controls";


            const editBtn=
            document.createElement(
                "button"
            );

            editBtn.className=
            "editBtn";

            editBtn.textContent=
            "Edit";


            editBtn.onclick=()=>{

                openModal(
                    gIndex
                );

            };


            const deleteBtn=
            document.createElement(
                "button"
            );

            deleteBtn.className=
            "deleteBtn";

            deleteBtn.textContent=
            "X";


            deleteBtn.onclick=()=>{

                openDeleteModal(
                    gIndex
                );

            };


            controls
            .appendChild(
                editBtn
            );

            controls
            .appendChild(
                deleteBtn
            );


            wrapper
            .appendChild(
                controls
            );

        }


        programContainer
        .appendChild(
            wrapper
        );

    });


    // ADD BUTTON
    if(isAdmin){

        const wrapper=
        document.createElement(
            "div"
        );


        const addBtn=
        document.createElement(
            "button"
        );


        addBtn.className=
        "program_btn";


        addBtn.textContent=
        "+ ADD PROGRAM";


        addBtn.onclick=()=>{

            openModal();

        };


        wrapper
        .appendChild(
            addBtn
        );

        programContainer
        .appendChild(
            wrapper
        );

    }

}


// =====================
// SAVE
// =====================
saveBtn.onclick=()=>{

    const inputs=
    modalListContainer
    .querySelectorAll(
        "input"
    );

    const values=[];


    inputs.forEach(
    input=>{

        if(
            input.value
            .trim()
        ){

            values.push(
            input.value
            .trim()
            );

        }

    });


    if(
        values.length===0
    ) return;


    if(
        editIndex===null
    ){

        programGroups.push({

            programs:values

        });

    }else{

        programGroups[
            editIndex
        ].programs=
        values;

    }


    savePrograms();

    closeModal();

    renderPrograms();

};


// =====================
// DELETE CONFIRM
// =====================
confirmDeleteBtn.onclick=()=>{

    if(
        deleteIndex===null
    ) return;


    programGroups.splice(
        deleteIndex,
        1
    );


    savePrograms();

    renderPrograms();

    closeDeleteModal();

};


// =====================
// DELETE CANCEL
// =====================
cancelDeleteBtn.onclick=
closeDeleteModal;


// =====================
// ADD FIELD BUTTON
// =====================
document.addEventListener(
"click",
(e)=>{

    if(
        e.target &&
        e.target.id===
        "addFieldBtn"
    ){

        addInputField("");

    }

});


// =====================
// CANCEL
// =====================
cancelBtn.onclick=
closeModal;


// =====================
// ADMIN MODE
// =====================
adminModeBtn.onclick=
(e)=>{

    e.preventDefault();

    isAdmin=
    !isAdmin;


    adminModeBtn.innerHTML=
    isAdmin
    ?
    '<i class="fa-solid fa-shield"></i> User Mode'
    :
    '<i class="fa-solid fa-shield"></i> Admin Mode';


    renderPrograms();

};


// =====================
// SIDEBAR
// =====================
document
.getElementById(
"menuBtn"
)
.onclick=()=>{

document
.getElementById(
"sidebar"
)
.classList.add(
"active"
);

document
.getElementById(
"overlay"
)
.classList.add(
"active"
);

};


document
.getElementById(
"overlay"
)
.onclick=()=>{

document
.getElementById(
"sidebar"
)
.classList.remove(
"active"
);

document
.getElementById(
"overlay"
)
.classList.remove(
"active"
);

};


// =====================
// INIT
// =====================
renderPrograms();