const experiences = [
  {
    id: "sunrise-game-drive",
    name: "Sunrise Game Drive + Photo Session",
    duration: "1 Day",
    price: 220,
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d040a94?auto=format&fit=crop&w=900&q=80",
    description:
      "Early morning drive focused on big cats, elephants, and golden-hour photography.",
  },
  {
    id: "maasai-cultural-journey",
    name: "Maasai Cultural Journey",
    duration: "2 Days",
    price: 390,
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d040a94?auto=format&fit=crop&w=900&q=80",
    description:
      "Authentic cultural immersion with portrait storytelling and traditional experiences.",
  },
  {
    id: "great-migration-expedition",
    name: "Great Migration Expedition",
    duration: "4 Days",
    price: 850,
    image:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=900&q=80",
    description:
      "A high-impact wildlife route following migration crossings with pro field guidance.",
  },
  {
    id: "private-photography-masterclass",
    name: "Private Photography Masterclass",
    duration: "3 Days",
    price: 1100,
    image:
      "https://images.unsplash.com/photo-1520697222865-89f7d5f0f5d2?auto=format&fit=crop&w=900&q=80",
    description:
      "One-on-one coaching for wildlife composition, camera settings, and editing workflow.",
  },
  {
    id: "amboseli-game-drive",
    name: "Amboseli Game Drive",
    duration: "1 Day",
    price: 260,
    image: "images/amboseli-game-drive.png",
    description:
      "Classic Amboseli safari with views of elephants, open plains, and Kilimanjaro scenery.",
  },
  {
    id: "mara-game-drive",
    name: "Mara Game Drive",
    duration: "1 Day",
    price: 300,
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d040a94?auto=format&fit=crop&w=900&q=80",
    description:
      "Full-day Maasai Mara wildlife drive focused on buffalo sightings and dramatic landscapes.",
  },
];

const storageKey = "wild_maasai_bookings";
const businessWhatsAppNumber = "254721997841";
const businessWhatsAppUrl = `https://wa.me/${businessWhatsAppNumber}`;

const experienceGrid = document.getElementById("experienceGrid");
const experienceSelect = document.getElementById("experienceSelect");
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const bookingsTableBody = document.getElementById("bookingsTableBody");

function currency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function renderExperiences() {
  const cards = experiences
    .map(
      (experience) => `
        <article class="card">
          <img src="${experience.image}" alt="${experience.name}" />
          <div class="card-content">
            <h4>${experience.name}</h4>
            <p class="card-meta">${experience.duration} - ${currency(experience.price)} / person</p>
            <p>${experience.description}</p>
          </div>
        </article>
      `
    )
    .join("");

  experienceGrid.innerHTML = cards;
}

function populateExperienceSelect() {
  experienceSelect.innerHTML = `
    <option value="">Choose an experience</option>
    ${experiences
      .map(
        (experience) => `
          <option value="${experience.id}">
            ${experience.name} (${currency(experience.price)})
          </option>
        `
      )
      .join("")}
  `;
}

function readBookings() {
  try {
    const data = localStorage.getItem(storageKey);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(storageKey, JSON.stringify(bookings));
}

function generateBookingId() {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `WM-${randomPart}`;
}

function renderBookingsTable() {
  const bookings = readBookings();

  if (bookings.length === 0) {
    bookingsTableBody.innerHTML = `
      <tr>
        <td colspan="7">No bookings yet. Submit your first booking above.</td>
      </tr>
    `;
    return;
  }

  bookingsTableBody.innerHTML = bookings
    .map((booking) => {
      const statusClass =
        booking.status === "Cancelled" ? "status-cancelled" : "status-confirmed";
      return `
        <tr>
          <td>${booking.id}</td>
          <td>${booking.fullName}</td>
          <td>${booking.experienceName}</td>
          <td>${booking.date}</td>
          <td>${booking.guests}</td>
          <td>
            <span class="status-pill ${statusClass}">${booking.status}</span>
          </td>
          <td>
            <button class="action-btn" data-action="toggle" data-booking-id="${booking.id}">
              ${booking.status === "Cancelled" ? "Reinstate" : "Cancel"}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function createBooking(formData) {
  const selectedExperience = experiences.find(
    (experience) => experience.id === formData.experienceId
  );

  return {
    id: generateBookingId(),
    fullName: formData.fullName.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    date: formData.date,
    guests: Number(formData.guests),
    notes: formData.notes?.trim() ?? "",
    experienceId: selectedExperience.id,
    experienceName: selectedExperience.name,
    status: "Confirmed",
    createdAt: new Date().toISOString(),
  };
}

function onBookingSubmit(event) {
  event.preventDefault();
  const formData = Object.fromEntries(new FormData(bookingForm).entries());

  if (!formData.experienceId) {
    formMessage.textContent = "Please select an experience.";
    return;
  }

  const bookings = readBookings();
  const newBooking = createBooking(formData);
  bookings.unshift(newBooking);
  saveBookings(bookings);
  bookingForm.reset();
  formMessage.textContent = "Booking submitted successfully.";
  renderBookingsTable();
  openWhatsAppWithBooking(newBooking);
}

function openWhatsAppWithBooking(booking) {
  const message = [
    "Hello Wild Maasai Photography and Safaris, I have completed a booking.",
    `Booking ID: ${booking.id}`,
    `Name: ${booking.fullName}`,
    `Experience: ${booking.experienceName}`,
    `Date: ${booking.date}`,
    `Guests: ${booking.guests}`,
    `Phone: ${booking.phone}`,
  ].join("\n");

  const whatsappUrl = `${businessWhatsAppUrl}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

function setWhatsAppLinks() {
  const whatsappLinks = document.querySelectorAll("[data-whatsapp-link]");
  whatsappLinks.forEach((link) => {
    if (link instanceof HTMLAnchorElement) {
      link.href = businessWhatsAppUrl;
      link.textContent = businessWhatsAppUrl;
    }
  });
}

function onBookingsTableClick(event) {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  if (target.dataset.action !== "toggle") {
    return;
  }

  const bookingId = target.dataset.bookingId;
  const bookings = readBookings();
  const booking = bookings.find((item) => item.id === bookingId);

  if (!booking) {
    return;
  }

  booking.status = booking.status === "Cancelled" ? "Confirmed" : "Cancelled";
  saveBookings(bookings);
  renderBookingsTable();
}

function init() {
  renderExperiences();
  populateExperienceSelect();
  renderBookingsTable();
  setWhatsAppLinks();
  bookingForm.addEventListener("submit", onBookingSubmit);
  bookingsTableBody.addEventListener("click", onBookingsTableClick);
}

init();
