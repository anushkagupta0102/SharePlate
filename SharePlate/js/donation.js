document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("donationForm");
  if (!form) return;
  form.addEventListener("submit", submitDonation);
  const prepared = document.getElementById("preparedAt"),
    deadline = document.getElementById("deadline");
  if (prepared && deadline) {
    prepared.addEventListener("change", () => {
      deadline.min = prepared.value;
    });
  }
});
function submitDonation(event) {
  event.preventDefault();
  const form = event.currentTarget,
    notice = document.getElementById("formNotice");
  const data = Object.fromEntries(new FormData(form).entries());
  const quantity = Number(data.quantity),
    prepared = new Date(data.preparedAt),
    deadline = new Date(data.deadline),
    now = new Date();
  let error = "";
  if (!Number.isInteger(quantity) || quantity < 1)
    error = "Quantity must be a whole number greater than zero.";
  else if (Number.isNaN(prepared.getTime()) || Number.isNaN(deadline.getTime()))
    error = "Please enter valid preparation and collection dates.";
  else if (prepared > now) error = "Preparation date cannot be in the future.";
  else if (deadline <= now)
    error = "Collection deadline must be in the future.";
  else if (deadline <= prepared)
    error = "Collection deadline must be after preparation time.";
  if (error) {
    notice.className = "notice error";
    notice.textContent = error;
    return;
  }
  const food = {
    id: "food-" + Date.now(),
    name: data.foodName.trim(),
    donor: data.donor.trim(),
    contact: data.contact.trim(),
    category: data.category,
    description: data.description.trim(),
    quantity,
    unit: data.unit,
    preparedAt: data.preparedAt,
    deadline: data.deadline,
    location: data.location.trim(),
    image:
      data.image.trim() ||
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900",
    createdAt: new Date().toISOString(),
    demo: false,
  };
  const foods = getFoods();
  foods.unshift(food);
  if (!saveFoods(foods)) {
    notice.className = "notice error";
    notice.textContent =
      "Your listing could not be saved. Please check browser storage.";
    return;
  }
  notice.className = "notice success";
  notice.textContent =
    "Your food listing is live! It is now visible on the Explore Food page.";
  form.reset();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("Thank you for sharing food with your community!");
}
