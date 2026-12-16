document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("dashboardStats")) renderDashboard();
});
function renderDashboard() {
  const foods = getFoods(),
    reservations = getReservations(),
    active = foods.filter((f) => f.quantity > 0),
    donated = foods.reduce(
      (sum, f) =>
        sum +
        Number(f.quantity) +
        reservations
          .filter((r) => r.foodId === f.id)
          .reduce((s, r) => s + r.quantity, 0),
      0,
    ),
    rescued = reservations.reduce((sum, r) => sum + r.quantity, 0);
  const stats = [
    ["Total food donations", foods.length, "🥬"],
    ["Meals rescued", rescued, "🍽"],
    ["Active listings", active.length, "📦"],
    ["Reservations", reservations.length, "🤝"],
  ];
  document.getElementById("dashboardStats").innerHTML = stats
    .map(
      (s) =>
        `<div class="dash-stat"><span>${s[0]}</span><span class="dash-icon">${s[2]}</span><strong>${s[1].toLocaleString("en-IN")}</strong></div>`,
    )
    .join("");
  const donationRows = foods
    .slice(0, 5)
    .map(
      (f) =>
        `<tr><td><strong>${escapeHTML(f.name)}</strong><br><small class="muted">${escapeHTML(f.donor)}</small></td><td>${f.quantity} ${escapeHTML(f.unit)}</td><td><span class="status ${f.quantity < 5 ? "low" : ""}">${f.quantity > 0 ? "Available" : "Claimed"}</span></td></tr>`,
    )
    .join("");
  document.getElementById("recentDonations").innerHTML =
    donationRows || "<tr><td colspan='3'>No donations yet.</td></tr>";
  const reservationRows = reservations
    .slice(0, 5)
    .map(
      (r) =>
        `<tr><td>${escapeHTML(r.foodName)}</td><td>${escapeHTML(r.name)}</td><td>${r.quantity} ${escapeHTML(r.unit)}</td></tr>`,
    )
    .join("");
  document.getElementById("recentReservations").innerHTML =
    reservationRows || "<tr><td colspan='3'>No reservations yet.</td></tr>";
  renderActivityChart(foods);
  const activity = document.getElementById("activityList");
  const events = [
    ...foods.map((f) => ({
      date: f.createdAt,
      text: `${f.name} was listed by ${f.donor}`,
    })),
    ...reservations.map((r) => ({
      date: r.createdAt,
      text: `${r.name} reserved ${r.quantity} ${r.unit} of ${r.foodName}`,
    })),
  ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);
  activity.innerHTML = events.length
    ? events
        .map(
          (e) =>
            `<div class="activity"><span class="activity-dot"></span><div><strong>${escapeHTML(e.text)}</strong><small>${formatDate(e.date)}</small></div></div>`,
        )
        .join("")
    : "<p>No activity to display yet.</p>";
}
function renderActivityChart(foods) {
  const chart = document.getElementById("activityChart");
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  const counts = days.map(
    (d) =>
      foods.filter((f) => {
        const created = new Date(f.createdAt);
        return created.toDateString() === d.toDateString();
      }).length,
  );
  const max = Math.max(1, ...counts);
  chart.innerHTML = days
    .map(
      (d, i) =>
        `<div class="bar-col"><div class="bar" style="height:${Math.max(4, (counts[i] / max) * 150)}px" title="${counts[i]} donations"></div><small>${d.toLocaleDateString("en-IN", { weekday: "short" })}</small></div>`,
    )
    .join("");
}
