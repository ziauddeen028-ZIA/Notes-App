


let addNotes = document.getElementById("add-notes");
let dialog = document.querySelector("dialog");
let closebtn = document.getElementById("close");
let title = document.getElementById("note-title");
let content = document.getElementById("note-content");
let save = document.getElementById("save-notes");
let cancel = document.getElementById("cancel");
let deletenote = document.querySelector(".delete");
let notesContainer = document.querySelector(".notes-container");
let notes = document.querySelector(".notes");
let themebtn = document.getElementById("themechange");
let newNotes = document.getElementById("newNotes");
let startDiv = document.querySelector(".startnotes");

function updateStorage() {
    localStorage.setItem("quick-notes", notesContainer.innerHTML);
    toggleEmptyState();
}

let value = 0;
function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("quick-notes") || "";
    toggleEmptyState();
}

showNotes();

function toggleEmptyState() {
    if (!notesContainer.innerHTML.trim()) {
        startDiv.style.display = "block";   // show empty state
        notesContainer.style.display = "none";
    } else {
        startDiv.style.display = "none";    // hide empty state
        notesContainer.style.display = "grid";
    }
}


addNotes.addEventListener("click", () => {
    dialog.showModal();
    title.focus();

})
newNotes.addEventListener("click", (event) => {
    dialog.showModal();
    title.focus();
    event.target.parentElement.remove();
})



closebtn.addEventListener("click", () => {
    dialog.close();
});

cancel.addEventListener("click", () => {
    dialog.close();
});


save.addEventListener("click", (event) => {
    event.preventDefault();
    let div = document.createElement("div");
    div.setAttribute("class", "notes");
    notesContainer.prepend(div);
    div.innerHTML =
        `<h2 id="title">${title.value}</h2>
         <p>${content.value}</p>
         <button class="delete" onclick="delNotes(event)"><i class="fa fa-trash" aria-hidden="true"></i></button>
`
    dialog.close();
    updateStorage();
});


function delNotes(event) {
    event.target.closest(".notes").remove();
    updateStorage();
}

themebtn.addEventListener("click", function () {

    if (document.body.classList.toggle("dark-theme")) {
        themebtn.textContent = "☀️";
    }
    else {
        themebtn.textContent = " 🌙";
    }
})