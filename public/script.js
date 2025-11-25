const form = document.getElementById("note-form");
const input = document.getElementById("note-input");
const list = document.getElementById("notes-list");

async function loadNotes() {
  const res = await fetch("/notes");
  const notes = await res.json();
  render(notes);
}

function render(notes) {
  list.innerHTML = "";
  notes.forEach(note => {
    const li = document.createElement("li");
    const text = document.createElement("div");
    text.textContent = note.text;
    const time = document.createElement("span");
    time.textContent = new Date(note.createdAt).toLocaleString();
    li.append(text, time);
    list.appendChild(li);
  });
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  await fetch("/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
  input.value = "";
  loadNotes();
});

loadNotes();
