
/* =========================================
   EVENTLY — LUXURY EDITORIAL JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. SELECT HTML ELEMENTS
    // =====================================

    const eventsContainer = document.querySelector(".events-container:not(.favourites-container)");
    const favouritesContainer = document.getElementById("favouritesContainer");
    const favouriteCount = document.getElementById("favouriteCount");

    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");

    const filterButtons = document.querySelectorAll(".filter-btn");

    const eventForm = document.getElementById("eventForm");
    const formMessage = document.getElementById("formMessage");

    const eventModal = document.getElementById("eventModal");
    const modalOverlay = document.getElementById("modalOverlay");
    const closeModal = document.getElementById("closeModal");
    const modalCloseBtn = document.getElementById("modalCloseBtn");

    const modalCategory = document.getElementById("modalCategory");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalDate = document.getElementById("modalDate");
    const modalLocation = document.getElementById("modalLocation");

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");


    // =====================================
    // 2. IMAGE COLLECTION
    // =====================================

    const categoryImages = {
        technology:
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=85",

        business:
            "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=85",

        creative:
            "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&q=85",

        education:
            "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=85",

        entertainment:
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=85"
    };


    // =====================================
    // 3. DEFAULT EVENTS
    // =====================================

    const defaultEvents = [
        {
            id: "event-1",
            title: "Future Tech Summit",
            category: "technology",
            date: "2027-06-18",
            location: "Karachi",
            description:
                "Explore emerging technologies, meet industry professionals, and discover the ideas shaping the future of technology.",
            image: categoryImages.technology
        },

        {
            id: "event-2",
            title: "Creative Minds Workshop",
            category: "creative",
            date: "2027-06-22",
            location: "Lahore",
            description:
                "A creative learning experience where you can explore new ideas, develop your skills, and connect with creative people.",
            image: categoryImages.creative
        },

        {
            id: "event-3",
            title: "Startup & Business Expo",
            category: "business",
            date: "2027-06-28",
            location: "Islamabad",
            description:
                "Discover business ideas, learn about entrepreneurship, and connect with people interested in building something new.",
            image: categoryImages.business
        },

        {
            id: "event-4",
            title: "Learning Beyond Limits",
            category: "education",
            date: "2027-07-05",
            location: "Karachi",
            description:
                "An educational gathering focused on learning, sharing knowledge, and discovering new opportunities for personal growth.",
            image: categoryImages.education
        },

        {
            id: "event-5",
            title: "The Music & Arts Evening",
            category: "entertainment",
            date: "2027-07-12",
            location: "Lahore",
            description:
                "Enjoy an evening celebrating music, art, creativity, and the power of bringing people together.",
            image: categoryImages.entertainment
        },

        {
            id: "event-6",
            title: "Web Development Workshop",
            category: "technology",
            date: "2026-11-30",
            location: "Karachi",
            description:
                "An interactive workshop introducing modern web development concepts, including HTML, CSS, JavaScript, and practical website-building techniques.",
            image: categoryImages.technology
        }
    ];


    // =====================================
    // 4. LOCAL STORAGE
    // =====================================

    function readStorage(key, fallback) {
        try {
            const saved = localStorage.getItem(key);

            if (!saved) {
                return fallback;
            }

            const parsed = JSON.parse(saved);

            return parsed ?? fallback;

        } catch (error) {
            console.error("Storage reading error:", error);
            return fallback;
        }
    }

    let createdEvents =
        readStorage("eventlyCreatedEvents", null) ||
        readStorage("eventlyCustomEvents", []);

    let favourites = readStorage("eventlyFavourites", []);

    if (!Array.isArray(createdEvents)) {
        createdEvents = [];
    }

    if (!Array.isArray(favourites)) {
        favourites = [];
    }

    function saveEvents() {
        localStorage.setItem(
            "eventlyCreatedEvents",
            JSON.stringify(createdEvents)
        );

        // Keep the older key updated for compatibility.
        localStorage.setItem(
            "eventlyCustomEvents",
            JSON.stringify(createdEvents)
        );
    }

    function saveFavourites() {
        localStorage.setItem(
            "eventlyFavourites",
            JSON.stringify(favourites)
        );
    }


    // =====================================
    // 5. NORMALIZE SAVED EVENT DATA
    // =====================================

    function normalizeEvent(event, index) {

        const title =
            event.title ||
            event.eventTitle ||
            event.name ||
            "Untitled Event";

        const category =
            String(event.category || event.eventCategory || "technology")
                .toLowerCase();

        const date =
            event.date ||
            event.eventDate ||
            "";

        const location =
            event.location ||
            event.eventLocation ||
            "Location not specified";

        /*
           IMPORTANT:
           Read the actual description property.
           Older versions may have saved it under
           eventDescription, details, or other names.
        */

        const description =
            event.description ??
            event.eventDescription ??
            event.details ??
            event.about ??
            event.eventDetails ??
            "";

        const image =
            event.image ||
            event.imageUrl ||
            event.eventImage ||
            categoryImages[category] ||
            categoryImages.technology;

        return {
            ...event,
            id: event.id || event._id || `custom-${index}-${Date.now()}`,
            title,
            category,
            date,
            location,
            description,
            image
        };
    }

    createdEvents = createdEvents.map(normalizeEvent);

    saveEvents();


    // =====================================
    // 6. COMBINE ALL EVENTS
    // =====================================

    let allEvents = [];

    function refreshEvents() {
        allEvents = [
            ...defaultEvents,
            ...createdEvents
        ];
    }

    refreshEvents();


    // =====================================
    // 7. HELPER FUNCTIONS
    // =====================================

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function formatDate(dateValue) {
        if (!dateValue) {
            return "Date not specified";
        }

        const date = new Date(dateValue + "T00:00:00");

        if (Number.isNaN(date.getTime())) {
            return escapeHTML(dateValue);
        }

        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }

    function formatCategory(category) {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }

    function getImage(event) {
        return event.image ||
            categoryImages[event.category] ||
            categoryImages.technology;
    }

    function isFavourite(eventId) {
        return favourites.some(item => {
            const id = typeof item === "object" ? item.id : item;
            return String(id) === String(eventId);
        });
    }


    // =====================================
    // 8. RENDER EVENT CARDS
    // =====================================

    function createEventCard(event) {

        const favourite = isFavourite(event.id);

        const image = getImage(event);

        return `
            <article class="event-item" data-id="${escapeHTML(event.id)}">

                <img
                    src="${escapeHTML(image)}"
                    alt="${escapeHTML(event.title)}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

                <div class="event-info">

                    <span class="event-category">
                        ${escapeHTML(formatCategory(event.category))}
                    </span>

                    <h3>${escapeHTML(event.title)}</h3>

                    <p>${escapeHTML(event.description || "Event description has not been added yet.")}</p>

                    <div class="event-meta">

                        <span class="event-date">
                            🗓️ ${escapeHTML(formatDate(event.date))}
                        </span>

                        <span class="event-location">
                            📍 ${escapeHTML(event.location)}
                        </span>

                    </div>

                    <div class="event-actions">

                        <button
                            class="details-btn"
                            type="button"
                            data-action="details"
                            data-id="${escapeHTML(event.id)}"
                        >
                            View Details
                        </button>

                        <button
                            class="favourite-btn ${favourite ? "active" : ""}"
                            type="button"
                            data-action="favourite"
                            data-id="${escapeHTML(event.id)}"
                            aria-label="${favourite ? "Remove from favourites" : "Add to favourites"}"
                            aria-pressed="${favourite}"
                        >
                            ${favourite ? "♥" : "♡"}
                        </button>

                    </div>

                </div>

            </article>
        `;
    }


    // =====================================
    // 9. DISPLAY EVENTS
    // =====================================

    let activeCategory = "all";

    function displayEvents() {

        const searchTerm = searchInput.value
            .trim()
            .toLowerCase();

        const filteredEvents = allEvents.filter(event => {

            const matchesCategory =
                activeCategory === "all" ||
                event.category === activeCategory;

            const matchesSearch =
                event.title.toLowerCase().includes(searchTerm) ||
                event.category.toLowerCase().includes(searchTerm) ||
                event.location.toLowerCase().includes(searchTerm) ||
                event.description.toLowerCase().includes(searchTerm);

            return matchesCategory && matchesSearch;
        });

        eventsContainer.innerHTML = filteredEvents
            .map(createEventCard)
            .join("");

        const emptyMessage = document.getElementById("emptyEventsMessage");

        if (emptyMessage) {
            emptyMessage.hidden = filteredEvents.length !== 0;
        }
    }


    // =====================================
    // 10. SEARCH
    // =====================================

    searchInput.addEventListener("input", displayEvents);

    searchBtn.addEventListener("click", displayEvents);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            displayEvents();
        }
    });


    // =====================================
    // 11. CATEGORY FILTERS
    // =====================================

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            activeCategory = button.dataset.category;

            displayEvents();
        });
    });


    // =====================================
    // 12. EVENT DETAILS MODAL
    // =====================================

    function openEventDetails(eventId) {

        const selectedEvent = allEvents.find(event =>
            String(event.id) === String(eventId)
        );

        if (!selectedEvent) {
            return;
        }

        modalCategory.textContent =
            formatCategory(selectedEvent.category);

        modalTitle.textContent =
            selectedEvent.title;

        /*
           FIX:
           Use the normalized description field.
           Do not accidentally display the title,
           category, or another event property.
        */

        modalDescription.textContent =
            selectedEvent.description ||
            "Event description has not been added yet.";

        modalDate.textContent =
            formatDate(selectedEvent.date);

        modalLocation.textContent =
            selectedEvent.location;

        eventModal.classList.add("active");
        eventModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    function closeEventDetails() {

        eventModal.classList.remove("active");
        eventModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";
    }

    closeModal.addEventListener("click", closeEventDetails);

    modalCloseBtn.addEventListener("click", closeEventDetails);

    modalOverlay.addEventListener("click", closeEventDetails);

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeEventDetails();
        }
    });


    // =====================================
    // 13. FAVOURITES
    // =====================================

    function displayFavourites() {

        const favouriteEvents = allEvents.filter(event =>
            isFavourite(event.id)
        );

        favouriteCount.textContent = favourites.length;

        if (favouriteEvents.length === 0) {

            favouritesContainer.innerHTML = `
                <div class="favourites-empty">

                    <span class="empty-star">✳</span>

                    <h3>Your collection starts here.</h3>

                    <p>
                        Save events you love and find them here whenever you need them.
                    </p>

                    <a href="#explore" class="text-link">
                        Explore events <span>→</span>
                    </a>

                </div>
            `;

            return;
        }

        favouritesContainer.innerHTML = favouriteEvents
            .map(createEventCard)
            .join("");
    }

    function toggleFavourite(eventId) {

        const alreadyFavourite = isFavourite(eventId);

        if (alreadyFavourite) {

            favourites = favourites.filter(item => {

                const id = typeof item === "object" ? item.id : item;

                return String(id) !== String(eventId);
            });

        } else {

            favourites.push(eventId);
        }

        saveFavourites();

        displayEvents();
        displayFavourites();
    }


    // =====================================
    // 14. EVENT CARD BUTTONS
    // =====================================

    function handleEventActions(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        const eventId = button.dataset.id;
        const action = button.dataset.action;

        if (action === "details") {
            openEventDetails(eventId);
        }

        if (action === "favourite") {
            toggleFavourite(eventId);
        }
    }

    eventsContainer.addEventListener("click", handleEventActions);

    favouritesContainer.addEventListener("click", handleEventActions);


    // =====================================
    // 15. CREATE NEW EVENT
    // =====================================

    eventForm.addEventListener("submit", event => {

        event.preventDefault();

        const title = document
            .getElementById("eventTitle")
            .value.trim();

        const category = document
            .getElementById("eventCategory")
            .value;

        const date = document
            .getElementById("eventDate")
            .value;

        const location = document
            .getElementById("eventLocation")
            .value.trim();

        const description = document
            .getElementById("eventDescription")
            .value.trim();


        if (!title || !category || !date || !location || !description) {

            formMessage.textContent =
                "Please complete all event fields.";

            return;
        }

        if (date < new Date().toISOString().slice(0, 10)) {

            formMessage.textContent =
                "Please select today or a future date.";

            return;
        }


        const newEvent = {
            id: "custom-" + Date.now(),
            title: title,
            category: category,
            date: date,
            location: location,
            description: description,
            image: categoryImages[category]
        };


        createdEvents.unshift(newEvent);

        saveEvents();

        refreshEvents();

        eventForm.reset();

        formMessage.textContent =
            "Your event has been published successfully!";

        displayEvents();
        displayFavourites();

        setTimeout(() => {
            formMessage.textContent = "";
        }, 4000);

        document.getElementById("explore").scrollIntoView({
            behavior: "smooth"
        });
    });


    // =====================================
    // 16. MOBILE NAVIGATION
    // =====================================

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("open");

            menuToggle.textContent =
                navLinks.classList.contains("open") ? "×" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");
                menuToggle.textContent = "☰";
            });
        });
    }


    // =====================================
    // 17. INITIALIZE WEBSITE
    // =====================================

    displayEvents();
    displayFavourites();

    console.log("Evently successfully initialized!");

});
