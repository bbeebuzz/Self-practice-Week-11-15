// 12.1 Clock
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
document.getElementById("tz").textContent = "Time zone: " + tz;

function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleString();
}
setInterval(updateClock, 1000);
updateClock();

// 12.2 Convert UTC → TH
document.getElementById("convertBtn").addEventListener("click", () => {
  const v = document.getElementById("utcInput").value;
  const d = new Date(v);

  if (isNaN(d.getTime())) {
    document.getElementById("result").textContent = "Invalid date";
    return;
  }

  document.getElementById("result").textContent =
    d.toLocaleString("th-TH", { timeZone: "Asia/Bangkok" });
});
