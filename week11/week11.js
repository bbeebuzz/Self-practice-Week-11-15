const BASE_URL = "https://jsonplaceholder.typicode.com";

const loadBtn = document.getElementById("loadBtn");
const quoteList = document.getElementById("quoteList");
const quoteForm = document.getElementById("quoteForm");
const statusEle = document.getElementById("status");

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;");
}

function renderQuoteCard(quote) {
  const div = document.createElement("div");
  div.innerHTML = `
    <p>${escapeHtml(quote.content)}</p>
    <p><b>— ${escapeHtml(quote.author)}</b></p>
    <button class="delBtn" data-id="${quote.id}">Delete</button>
    <hr>
  `;
  quoteList.appendChild(div);
}

// 11.1 – GET
loadBtn.addEventListener("click", async () => {
  quoteList.innerHTML = "<p>Loading...</p>";
  const res = await fetch(`${BASE_URL}/posts?_limit=5`);
  const data = await res.json();

  quoteList.innerHTML = "";
  data.forEach(p => {
    renderQuoteCard({ id: p.id, content: p.body, author: p.title });
  });
});

// 11.2 – POST
quoteForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const content = document.getElementById("content").value;
  const author = document.getElementById("author").value;

  statusEle.textContent = "Saving...";
  const res = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: author, body: content })
  });

  const data = await res.json();
  renderQuoteCard({ id: data.id, content, author });
  statusEle.textContent = "Quote Added.";
  quoteForm.reset();
});

// 11.3 – DELETE
quoteList.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("delBtn")) return;

  const id = e.target.dataset.id;
  await fetch(`${BASE_URL}/posts/${id}`, { method: "DELETE" });
  e.target.parentElement.remove();
});
