
const professionals = [
  {
    name: "Alex Johnson",
    skill: "Electrician",
    location: "London, United Kingdom",
    price: "£40 per service",
    icon: "⚡"
  },
  {
    name: "Daniel Mensah",
    skill: "Plumber",
    location: "Accra, Ghana",
    price: "GH₵150 per service",
    icon: "🚰"
  },
  {
    name: "Michael Smith",
    skill: "Carpenter",
    location: "Toronto, Canada",
    price: "CA$60 per hour",
    icon: "🪚"
  },
  {
    name: "Sarah Williams",
    skill: "Beauty",
    location: "Lagos, Nigeria",
    price: "₦15,000 per service",
    icon: "💇"
  },
  {
    name: "David Brown",
    skill: "Mechanic",
    location: "New York, USA",
    price: "$50 per service",
    icon: "🚗"
  },
  {
    name: "Emma Wilson",
    skill: "IT",
    location: "Sydney, Australia",
    price: "A$70 per hour",
    icon: "💻"
  },
  {
    name: "Joseph Clark",
    skill: "Construction",
    location: "Nairobi, Kenya",
    price: "Request a quote",
    icon: "🏗️"
  },
  {
    name: "Chris Taylor",
    skill: "Cleaning",
    location: "Dubai, UAE",
    price: "AED 100 per service",
    icon: "🧹"
  },
  {
    name: "Robert White",
    skill: "Painting",
    location: "Berlin, Germany",
    price: "€80 per service",
    icon: "🎨"
  },
  {
    name: "James Wilson",
    skill: "Transport",
    location: "Cape Town, South Africa",
    price: "Request a quote",
    icon: "🚚"
  },
  {
    name: "Peter Adams",
    skill: "Repair",
    location: "Singapore",
    price: "S$45 per service",
    icon: "🔧"
  },
  {
    name: "Maria Garcia",
    skill: "Other Services",
    location: "Madrid, Spain",
    price: "Request a quote",
    icon: "🌍"
  }
];

function displayProfessionals(list) {
  const container = document.getElementById("workerList");
  const noResults = document.getElementById("noResults");

  container.innerHTML = "";

  noResults.hidden = list.length !== 0;

  list.forEach(worker => {
    const card = document.createElement("div");
    card.className = "worker-card";

    card.innerHTML = `
      <div class="worker-cover">${worker.icon}</div>

      <div class="worker-info">
        <h3>${worker.name}</h3>

        <span class="worker-skill">${worker.skill}</span>

        <p>📍 ${worker.location}</p>

        <p class="worker-price">💰 ${worker.price}</p>

        <button onclick="contactProfessional('${worker.name}')">
          View Profile
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

function searchProfessionals() {
  const service = document
    .getElementById("serviceSearch")
    .value.toLowerCase()
    .trim();

  const location = document
    .getElementById("locationSearch")
    .value.toLowerCase()
    .trim();

  const results = professionals.filter(worker => {
    const matchesService =
      worker.skill.toLowerCase().includes(service) ||
      worker.name.toLowerCase().includes(service) ||
      service === "";

    const matchesLocation =
      worker.location.toLowerCase().includes(location) ||
      location === "";

    return matchesService && matchesLocation;
  });

  displayProfessionals(results);

  document.getElementById("professionals").scrollIntoView({
    behavior: "smooth"
  });
}

function filterCategory(category) {
  document.getElementById("serviceSearch").value = category;
  document.getElementById("locationSearch").value = "";

  searchProfessionals();
}

function showAll() {
  document.getElementById("serviceSearch").value = "";
  document.getElementById("locationSearch").value = "";

  displayProfessionals(professionals);
}

function contactProfessional(name) {
  alert(
    "You selected " + name +
    ". MASKO's real booking and messaging system will be added in a future version."
  );
}

function registerWorker() {
  alert(
    "Welcome to MASKO! Worker registration, account creation, " +
    "and profile publishing will be connected in the next development stage."
  );
}

displayProfessionals(professionals);
