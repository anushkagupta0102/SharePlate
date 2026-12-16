const STORAGE_KEYS = {
  foods: "shareplate_foods",
  reservations: "shareplate_reservations",
};
const demoFoods = [
  {
    id: "demo-1",
    name: "Vegetable Rice",
    donor: "Green Bowl Café",
    category: "Prepared Meals",
    quantity: 20,
    unit: "portions",
    preparedAt: "2026-12-15T11:30",
    deadline: "2026-12-16T20:00",
    location: "Atria Campus, Hebbal",
    description:
      "Freshly prepared vegetable rice with seasonal vegetables. Packed in individual food-grade containers.",
    image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=900",
    createdAt: "2026-12-15T12:00",
    demo: true,
  },
  {
    id: "demo-2",
    name: "Fresh Sandwiches",
    donor: "The Daily Crumb",
    category: "Bakery",
    quantity: 15,
    unit: "packs",
    preparedAt: "2026-12-15T10:00",
    deadline: "2026-12-16T18:30",
    location: "Manyata Tech Park, Bengaluru",
    description:
      "Assorted fresh vegetable sandwiches, individually wrapped and ready for collection.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900",
    createdAt: "2026-12-15T10:30",
    demo: true,
  },
  {
    id: "demo-3",
    name: "Chapati and Dal",
    donor: "Campus Community Kitchen",
    category: "Prepared Meals",
    quantity: 25,
    unit: "portions",
    preparedAt: "2026-12-15T12:15",
    deadline: "2026-12-16T19:00",
    location: "Nagawara Main Road",
    description:
      "A wholesome meal of soft chapatis and freshly cooked dal. Vegetarian.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
    createdAt: "2026-12-15T12:40",
    demo: true,
  },
  {
    id: "demo-4",
    name: "Vegetable Pulao",
    donor: "Saffron Meals",
    category: "Prepared Meals",
    quantity: 18,
    unit: "portions",
    preparedAt: "2026-12-15T13:00",
    deadline: "2026-12-16T20:30",
    location: "Jakkur, Bengaluru",
    description:
      "Aromatic vegetable pulao prepared today with raita packed separately.",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=900",
    createdAt: "2026-12-15T13:20",
    demo: true,
  },
  {
    id: "demo-5",
    name: "Fresh Fruits",
    donor: "Harvest Market",
    category: "Fruits & Vegetables",
    quantity: 10,
    unit: "kg",
    preparedAt: "2026-12-15T09:00",
    deadline: "2026-12-17T17:00",
    location: "Sahakara Nagar Market",
    description:
      "A mixed crate of seasonal apples, bananas, oranges and guavas. Please bring a reusable bag.",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=900",
    createdAt: "2026-12-15T09:15",
    demo: true,
  },
  {
    id: "demo-6",
    name: "Idli and Sambar",
    donor: "Morning Tiffin Hub",
    category: "Prepared Meals",
    quantity: 30,
    unit: "portions",
    preparedAt: "2026-12-15T08:00",
    deadline: "2026-12-16T16:00",
    location: "Hennur Cross",
    description:
      "Soft idlis with sambar and coconut chutney, packed for easy collection.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900",
    createdAt: "2026-12-15T08:25",
    demo: true,
  },
  {
    id: "demo-7",
    name: "Bread and Bakery Items",
    donor: "Oven & Grain Bakery",
    category: "Bakery",
    quantity: 12,
    unit: "packs",
    preparedAt: "2026-12-15T07:30",
    deadline: "2026-12-17T18:00",
    location: "Thanisandra, Bengaluru",
    description:
      "A selection of unsold bread rolls and bakery items, packed hygienically.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900",
    createdAt: "2026-12-15T08:00",
    demo: true,
  },
  {
    id: "demo-8",
    name: "Cooked Vegetable Meals",
    donor: "Kind Plate Catering",
    category: "Prepared Meals",
    quantity: 20,
    unit: "portions",
    preparedAt: "2026-12-15T12:00",
    deadline: "2026-12-16T19:30",
    location: "Kalyan Nagar",
    description:
      "Balanced vegetarian meal boxes with rice, vegetables and a side dish.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900",
    createdAt: "2026-12-15T12:30",
    demo: true,
  },
];
function readStore(key, fallback = []) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch (error) {
    console.warn("Storage read failed", error);
    return fallback;
  }
}
function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Storage write failed", error);
    return false;
  }
}
function getFoods() {
  return readStore(STORAGE_KEYS.foods, demoFoods);
}
function saveFoods(foods) {
  return writeStore(STORAGE_KEYS.foods, foods);
}
function getReservations() {
  return readStore(STORAGE_KEYS.reservations, []);
}
function saveReservations(items) {
  return writeStore(STORAGE_KEYS.reservations, items);
}
function initializeDemoData() {
  if (!localStorage.getItem(STORAGE_KEYS.foods)) saveFoods(demoFoods);
  if (!localStorage.getItem(STORAGE_KEYS.reservations)) saveReservations([]);
}
