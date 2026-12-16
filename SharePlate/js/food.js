document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("foodGrid");
  if (!grid) return;
  renderFoodListings();
  [
    "searchInput",
    "categoryFilter",
    "locationFilter",
    "availabilityFilter",
    "sortFilter",
  ].forEach((id) =>
    document.getElementById(id)?.addEventListener("input", renderFoodListings),
  );
  grid.addEventListener("click", handleFoodAction);
});
function renderFoodListings() {
  const grid = document.getElementById("foodGrid");
  if (!grid) return;
  let foods = getFoods();
  const search = (document.getElementById("searchInput")?.value || "")
      .toLowerCase()
      .trim(),
    category = document.getElementById("categoryFilter")?.value || "",
    location = (document.getElementById("locationFilter")?.value || "")
      .toLowerCase()
      .trim(),
    availability = document.getElementById("availabilityFilter")?.value || "",
    sort = document.getElementById("sortFilter")?.value || "recent";
  foods = foods.filter(
    (f) =>
      (!search ||
        f.name.toLowerCase().includes(search) ||
        f.donor.toLowerCase().includes(search)) &&
      (!category || f.category === category) &&
      (!location || f.location.toLowerCase().includes(location)) &&
      (!availability ||
        (availability === "available"
          ? Number(f.quantity) > 0
          : Number(f.quantity) <= 0)),
  );
  foods.sort((a, b) =>
    sort === "deadline"
      ? new Date(a.deadline) - new Date(b.deadline)
      : new Date(b.createdAt) - new Date(a.createdAt),
  );
  grid.innerHTML = foods.length
    ? foods.map(foodCard).join("")
    : `<div class="empty-state"><div class="empty-icon">🥗</div><h3>No food listings found</h3><p>Try changing your filters or check back soon.</p><a class="btn btn-outline" href="donate.html">Donate food</a></div>`;
  const count = document.getElementById("resultCount");
  if (count)
    count.textContent = `${foods.length} listing${foods.length === 1 ? "" : "s"} found`;
}
function handleFoodAction(event) {
  const detail = event.target.closest("[data-details]"),
    reserve = event.target.closest("[data-reserve]");
  if (detail) showFoodDetails(detail.dataset.details);
  if (reserve) showReservationForm(reserve.dataset.reserve);
}
function showFoodDetails(id) {
  const food = getFoods().find((f) => f.id === id);
  if (!food) return;
  openModal(
    `<img src="${escapeHTML(food.image)}" alt="${escapeHTML(food.name)}"><span class="pill">${escapeHTML(food.category)}</span><h2>${escapeHTML(food.name)}</h2><p>${escapeHTML(food.description)}</p><p><strong>Donor:</strong> ${escapeHTML(food.donor)}<br><strong>Available:</strong> ${food.quantity} ${escapeHTML(food.unit)}<br><strong>Prepared:</strong> ${formatDate(food.preparedAt)}<br><strong>Pickup:</strong> ${escapeHTML(food.location)}<br><strong>Collection deadline:</strong> ${formatDate(food.deadline)}</p><div class="modal-actions"><button class="btn btn-primary" data-modal-reserve="${escapeHTML(id)}">Reserve food</button><button class="btn btn-outline" onclick="closeModal()">Close</button></div>`,
  );
  document
    .querySelector("[data-modal-reserve]")
    ?.addEventListener("click", () => {
      closeModal();
      showReservationForm(id);
    });
}
function showReservationForm(id) {
  const food = getFoods().find((f) => f.id === id);
  if (!food || food.quantity <= 0)
    return showToast("This listing is no longer available.", "error");
  openModal(
    `<h2>Reserve ${escapeHTML(food.name)}</h2><p>${food.quantity} ${escapeHTML(food.unit)} currently available.</p><form id="reservationForm"><div class="field"><label for="reserveName">Your name</label><input id="reserveName" required maxlength="70" placeholder="Enter your name"></div><div class="field mt-24"><label for="reserveContact">Contact information</label><input id="reserveContact" required maxlength="80" placeholder="Phone or email"></div><div class="field mt-24"><label for="reserveQty">Quantity (${escapeHTML(food.unit)})</label><input id="reserveQty" type="number" min="1" max="${food.quantity}" value="1" required></div><p class="form-note">Please collect your reservation before the listed deadline.</p><button class="btn btn-primary" type="submit">Confirm reservation</button></form>`,
  );
  document.getElementById("reservationForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const qty = Number(document.getElementById("reserveQty").value),
      name = document.getElementById("reserveName").value.trim(),
      contact = document.getElementById("reserveContact").value.trim();
    const foods = getFoods(),
      current = foods.find((f) => f.id === id);
    if (!Number.isInteger(qty) || qty < 1 || qty > current.quantity) {
      showToast(
        "Please enter a valid quantity within the available amount.",
        "error",
      );
      return;
    }
    current.quantity -= qty;
    const reservations = getReservations();
    reservations.unshift({
      id: "res-" + Date.now(),
      foodId: id,
      foodName: current.name,
      quantity: qty,
      unit: current.unit,
      name,
      contact,
      createdAt: new Date().toISOString(),
      status: "Confirmed",
    });
    if (!saveFoods(foods) || !saveReservations(reservations)) {
      showToast(
        "Could not save your reservation. Check browser storage.",
        "error",
      );
      return;
    }
    closeModal();
    renderFoodListings();
    showToast(
      `Reservation confirmed for ${qty} ${current.unit} of ${current.name}.`,
    );
  });
}
