// DOM Elements
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");
const stickyCta = document.getElementById("stickyCta");
const roomModal = document.getElementById("roomModal");
const closeModal = document.getElementById("closeModal");
const roomCards = document.querySelectorAll(".room-card");
const modalBody = document.getElementById("modalBody");
const testimonialsTrack = document.getElementById("testimonialsTrack");
const prevTestimonial = document.getElementById("prevTestimonial");
const nextTestimonial = document.getElementById("nextTestimonial");
const carouselDots = document.getElementById("carouselDots");
const newsletterForm = document.getElementById("newsletterForm");
const bookingButtons = document.querySelectorAll(
  "#openBookingModal, #ctaBookStay, #footerBooking",
);

// Room Data
const rooms = {
  "sunlit-suite": {
    name: "The Sunlit Suite",
    price: "€280/night",
    description:
      "East-facing room bathed in morning light, with panoramic views of the olive grove. This sanctuary is designed for those who appreciate the quiet beauty of dawn.",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
    amenities: [
      {
        icon: "fas fa-bed",
        text: "King-size bed",
      },
      {
        icon: "fas fa-sun",
        text: "East-facing balcony",
      },
      {
        icon: "fas fa-tree",
        text: "Olive grove view",
      },
      {
        icon: "fas fa-bath",
        text: "Rain shower",
      },
      {
        icon: "fas fa-wind",
        text: "Air conditioning",
      },
      {
        icon: "fas fa-wifi",
        text: "High-speed WiFi",
      },
      {
        icon: "fas fa-mug-hot",
        text: "Nespresso machine",
      },
      {
        icon: "fas fa-spa",
        text: "Organic toiletries",
      },
    ],
    size: "45 m²",
    occupancy: "2 guests",
    availability: "Limited",
  },
  "coastal-retreat": {
    name: "The Coastal Retreat",
    price: "€320/night",
    description:
      "Private terrace overlooking the Mediterranean Sea, where gentle breezes carry salt and rosemary. Fall asleep to the sound of waves and wake to sunrise over the water.",
    images: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
    amenities: [
      {
        icon: "fas fa-bed",
        text: "King-size bed",
      },
      {
        icon: "fas fa-umbrella-beach",
        text: "Private terrace",
      },
      {
        icon: "fas fa-water",
        text: "Sea view",
      },
      {
        icon: "fas fa-bath",
        text: "Deep soaking tub",
      },
      {
        icon: "fas fa-wind",
        text: "Air conditioning",
      },
      {
        icon: "fas fa-wifi",
        text: "High-speed WiFi",
      },
      {
        icon: "fas fa-wine-glass-alt",
        text: "Welcome wine",
      },
      {
        icon: "fas fa-spa",
        text: "Luxury toiletries",
      },
    ],
    size: "55 m²",
    occupancy: "2 guests",
    availability: "Last room",
  },
};

// Initialize Variables
let lastScroll = 0;
let currentTestimonial = 0;
const totalTestimonials = document.querySelectorAll(".testimonial-card").length;
let map;

// Initialize Functions
function init() {
  setupEventListeners();
  initMap();
  initIntersectionObserver();
  updateTestimonialDots();
}

// Event Listeners Setup
function setupEventListeners() {
  // Mobile menu toggle
  menuToggle.addEventListener("click", toggleMobileMenu);

  // Close mobile menu when clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Navigation scroll effect
  window.addEventListener("scroll", handleScroll);

  // Back to top button
  backToTop.addEventListener("click", scrollToTop);

  // Room modal
  roomCards.forEach((card) => {
    card.addEventListener("click", () => openRoomModal(card.dataset.room));
  });

  closeModal.addEventListener("click", closeRoomModal);
  roomModal.addEventListener("click", (e) => {
    if (e.target === roomModal) closeRoomModal();
  });

  // Testimonial carousel
  prevTestimonial.addEventListener("click", showPrevTestimonial);
  nextTestimonial.addEventListener("click", showNextTestimonial);

  // Carousel dots
  document.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", (e) => {
      const index = parseInt(e.target.dataset.index);
      showTestimonial(index);
    });
  });

  // Newsletter form
  newsletterForm.addEventListener("submit", handleNewsletterSubmit);

  // Booking buttons
  bookingButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  // Virtual tour button
  document.getElementById("openVirtualTour").addEventListener("click", (e) => {
    e.preventDefault();
    alert(
      "Virtual tour would open here. In a real implementation, this would show a 360° tour or video.",
    );
  });

  // Escape key to close modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && roomModal.classList.contains("active")) {
      closeRoomModal();
    }
  });
}

// Mobile Menu Functions
function toggleMobileMenu() {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
  menuToggle.setAttribute(
    "aria-expanded",
    menuToggle.getAttribute("aria-expanded") === "false" ? "true" : "false",
  );

  // Prevent body scroll when menu is open
  document.body.style.overflow = navMenu.classList.contains("active")
    ? "hidden"
    : "";
}

function closeMobileMenu() {
  menuToggle.classList.remove("active");
  navMenu.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

// Scroll Functions
function handleScroll() {
  const currentScroll = window.pageYOffset;

  // Navbar background on scroll
  if (currentScroll > 100) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }

  // Back to top button visibility
  if (currentScroll > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }

  // Sticky CTA visibility
  if (currentScroll > 1000 && window.innerWidth < 768) {
    stickyCta.classList.add("visible");
  } else {
    stickyCta.classList.remove("visible");
  }

  // Active nav link based on scroll position
  updateActiveNavLink();

  lastScroll = currentScroll;
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPosition = window.scrollY + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Room Modal Functions
function openRoomModal(roomId) {
  const room = rooms[roomId];
  if (!room) return;

  modalBody.innerHTML = `
                <div class="modal-gallery">
                    <div class="modal-main-image">
                        <img src="${room.images[0]}" alt="${room.name}" id="mainModalImage">
                    </div>
                    <div class="modal-thumbnails">
                        ${room.images
                          .map(
                            (img, index) => `
                            <div class="modal-thumbnail ${index === 0 ? "active" : ""}" data-index="${index}">
                                <img src="${img}" alt="${room.name} - view ${index + 1}">
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
                
                <div class="modal-info">
                    <div class="modal-details">
                        <h3>${room.name}</h3>
                        <p>${room.description}</p>
                        
                        <div class="room-specs" style="display: flex; gap: var(--space-6); margin: var(--space-4) 0;">
                            <div><strong>Size:</strong> ${room.size}</div>
                            <div><strong>Occupancy:</strong> ${room.occupancy}</div>
                            <div><strong>Availability:</strong> ${room.availability}</div>
                        </div>
                        
                        <h4 style="margin-top: var(--space-6);">Amenities</h4>
                        <div class="modal-amenities">
                            ${room.amenities
                              .map(
                                (amenity) => `
                                <div class="amenity">
                                    <i class="${amenity.icon}"></i>
                                    <span>${amenity.text}</span>
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>
                    
                    <div class="modal-booking">
                        <div class="modal-price">${room.price}</div>
                        <p style="margin-bottom: var(--space-4); color: var(--charcoal-700);">Includes breakfast, WiFi, and access to all common areas.</p>
                        
                        <form class="booking-form">
                            <div class="form-group">
                                <label for="checkin">Check-in</label>
                                <input type="date" id="checkin" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="checkout">Check-out</label>
                                <input type="date" id="checkout" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="guests">Guests</label>
                                <select id="guests">
                                    <option value="1">1 Guest</option>
                                    <option value="2" selected>2 Guests</option>
                                </select>
                            </div>
                            
                            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: var(--space-4);">Book Now</button>
                        </form>
                        
                        <p style="font-size: var(--text-xs); color: var(--charcoal-700); margin-top: var(--space-4); text-align: center;">
                            Free cancellation up to 14 days before arrival
                        </p>
                    </div>
                </div>
            `;

  // Add event listeners to thumbnails
  document.querySelectorAll(".modal-thumbnail").forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      const index = thumbnail.dataset.index;
      document.getElementById("mainModalImage").src = room.images[index];

      // Update active thumbnail
      document
        .querySelectorAll(".modal-thumbnail")
        .forEach((t) => t.classList.remove("active"));
      thumbnail.classList.add("active");
    });
  });

  // Add event listener to booking form
  modalBody.querySelector(".booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert(
      `Thank you! Your booking request for ${room.name} has been received. We'll contact you shortly to confirm.`,
    );
    closeRoomModal();
  });

  roomModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeRoomModal() {
  roomModal.classList.remove("active");
  document.body.style.overflow = "";
}

function openBookingModal() {
  // For simplicity, open the first room modal
  openRoomModal("sunlit-suite");
}

// Testimonial Carousel Functions
function showPrevTestimonial() {
  currentTestimonial =
    (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
  updateTestimonial();
}

function showNextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
  updateTestimonial();
}

function showTestimonial(index) {
  currentTestimonial = index;
  updateTestimonial();
}

function updateTestimonial() {
  const translateX = -currentTestimonial * 100;
  testimonialsTrack.style.transform = `translateX(${translateX}%)`;

  // Update active testimonial classes
  document.querySelectorAll(".testimonial-card").forEach((card, index) => {
    if (index === currentTestimonial) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });

  updateTestimonialDots();
}

function updateTestimonialDots() {
  document.querySelectorAll(".carousel-dot").forEach((dot, index) => {
    if (index === currentTestimonial) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

// Newsletter Form
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const email = e.target.querySelector("input").value;

  // In a real implementation, you would send this to a server
  alert(
    `Thank you for subscribing with ${email}! You'll receive our next newsletter.`,
  );
  e.target.reset();
}

// Intersection Observer for animations
function initIntersectionObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  // Observe all animated elements
  document
    .querySelectorAll(
      ".section-header, .feature-card, .room-card, .testimonial-card, .cta-content",
    )
    .forEach((el) => {
      observer.observe(el);
    });
}

// Map Initialization
function initMap() {
  // Only initialize if map element exists
  if (!document.getElementById("map")) return;

  map = L.map("map").setView([42.441, 11.22], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 18,
  }).addTo(map);

  // Custom icon
  const oliveIcon = L.divIcon({
    html: '<i class="fas fa-map-marker-alt" style="color: #6E7C5B; font-size: 32px;"></i>',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    className: "olive-marker",
  });

  // Add marker
  L.marker([42.441, 11.22], {
    icon: oliveIcon,
  })
    .addTo(map)
    .bindPopup(
      "<strong>Via Oliva Guesthouse</strong><br>Via dell'Ulivo 12, Tuscany",
    );
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", init);
