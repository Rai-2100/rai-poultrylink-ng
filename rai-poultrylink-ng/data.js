// Shared reference data

const NIGERIAN_STATES = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
  "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT (Abuja)","Gombe",
  "Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos",
  "Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto",
  "Taraba","Yobe","Zamfara"
];

const CATEGORIES = [
  { id: "live",    label: "Live Birds",       icon: "🐔" },
  { id: "dressed", label: "Dressed Chicken",  icon: "🍗" },
  { id: "eggs",    label: "Eggs",             icon: "🥚" },
  { id: "chicks",  label: "Day-Old Chicks",   icon: "🐣" },
  { id: "feed",    label: "Feed & Supplies",  icon: "🌾" }
];

const UNITS = ["bird", "crate", "kg", "carton", "bag (25kg)", "bag (50kg)", "pack"];

function categoryMeta(id) {
  return CATEGORIES.find(c => c.id === id) || { label: id, icon: "•" };
}

function formatNaira(amount) {
  const n = Number(amount);
  if (Number.isNaN(n)) return "₦—";
  return "₦" + n.toLocaleString("en-NG");
}

function populateSelect(select, items, placeholder) {
  select.innerHTML = "";
  const optAll = document.createElement("option");
  optAll.value = "";
  optAll.textContent = placeholder;
  select.appendChild(optAll);
  items.forEach(item => {
    const opt = document.createElement("option");
    if (typeof item === "string") {
      opt.value = item;
      opt.textContent = item;
    } else {
      opt.value = item.id;
      opt.textContent = `${item.icon} ${item.label}`;
    }
    select.appendChild(opt);
  });
}

function whatsappLink(phone, message) {
  const digits = phone.replace(/[^0-9]/g, "");
  // Nigerian numbers: convert leading 0 to 234
  const intl = digits.startsWith("0") ? "234" + digits.slice(1) : digits;
  return `https://wa.me/${intl}?text=${encodeURIComponent(message)}`;
}
