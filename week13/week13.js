// 13.1 Confirm delete
document.getElementById("todoList").addEventListener("click", (e) => {
  if (e.target.classList.contains("delBtn")) {
    const ok = confirm("Delete this item?");
    if (ok) e.target.parentElement.remove();
  }
});

// 13.2 <dialog>
const dlg = document.getElementById("nameDialog");
document.getElementById("openDialog").onclick = () => dlg.showModal();

dlg.addEventListener("close", () => {
  const name = document.getElementById("nameInput").value.trim();
  if (dlg.returnValue === "ok" && name)
    document.getElementById("greetMsg").textContent = "Hello, " + name;
});
