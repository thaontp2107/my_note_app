const openModalButton = document.getElementById("openModal");
const cancelModalButton = document.getElementById("cancelModal");
const overlay = document.getElementById("noteOverlay");
const noteForm = document.getElementById("noteForm");
const titleInput = document.getElementById("noteTitle");
const contentInput = document.getElementById("noteContent");
const notesList = document.getElementById("notesList");
const modalTitle = document.getElementById("modalTitle");

let notes = JSON.parse(localStorage.getItem("myNotes")) || [];
let editingNoteId = null;

function openModal(note = null) {
  overlay.classList.remove("hidden");

  if (note) {
    editingNoteId = note.id;
    modalTitle.textContent = "Sửa ghi chú";
    titleInput.value = note.title;
    contentInput.value = note.content;
  } else {
    editingNoteId = null;
    modalTitle.textContent = "Thêm ghi chú";
    noteForm.reset();
  }

  titleInput.focus();
}

function closeModal() {
  overlay.classList.add("hidden");
  noteForm.reset();
  editingNoteId = null;
  modalTitle.textContent = "Thêm ghi chú";
}

function saveNotes() {
  localStorage.setItem("myNotes", JSON.stringify(notes));
}

function renderNotes() {
  notesList.innerHTML = "";

  notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note-card";

    const title = document.createElement("h3");
    title.textContent = note.title;

    const content = document.createElement("p");
    content.textContent = note.content;

    const footer = document.createElement("div");
    footer.className = "note-card-footer";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Sửa";
    editButton.addEventListener("click", () => openModal(note));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Xóa";
    deleteButton.addEventListener("click", () => {
      const confirmed = confirm("Bạn có chắc muốn xóa ghi chú này không?");
      if (!confirmed) return;

      notes = notes.filter((item) => item.id !== note.id);
      saveNotes();
      renderNotes();
    });

    footer.append(editButton, deleteButton);
    card.append(title, content, footer);
    notesList.appendChild(card);
  });
}

openModalButton.addEventListener("click", () => openModal());
cancelModalButton.addEventListener("click", closeModal);

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !overlay.classList.contains("hidden")) {
    closeModal();
  }
});

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) return;

  if (editingNoteId !== null) {
    notes = notes.map((note) =>
      note.id === editingNoteId ? { ...note, title, content } : note
    );
  } else {
    notes.unshift({
      id: Date.now(),
      title,
      content
    });
  }

  saveNotes();
  renderNotes();
  closeModal();
});

renderNotes();
