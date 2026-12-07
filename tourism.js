// ============================================
// TOURISM CONNECT - JavaScript Logic
// ============================================

// Global Variables
let selectedDestinations = [];
let selectedHotels = []; // Changed to array to support multiple selections
let selectedService = null;
let hotelData = {};
let allHotels = {};

// Hotel Data Database
const hotelsDatabase = {
    'Kilimanjaro': [
        {
            id: 'kili-1',
            name: 'Mountain Peak Lodge',
            budget: 'budget',
            price: 150,
            rating: 4,
            location: 'Moshi',
            contact: '+255 27 275 4311',
            services: ['Basic Rooms', 'Restaurant', 'Tour Organization'],
            description: 'Affordable base for Kilimanjaro trekking adventures.'
        },
        {
            id: 'kili-2',
            name: 'Kilimanjaro Grand Hotel',
            budget: 'mid',
            price: 250,
            rating: 4.5,
            location: 'Arusha',
            contact: '+255 27 250 7421',
            services: ['Comfortable Rooms', 'Spa', 'Restaurant', 'Tour Guides'],
            description: 'Quality accommodation with excellent trekking support.'
        },
        {
            id: 'kili-3',
            name: 'African Summit Luxury Resort',
            budget: 'luxury',
            price: 450,
            rating: 5,
            location: 'Arusha',
            contact: '+255 27 250 3905',
            services: ['Premium Suites', 'Spa', 'Fine Dining', 'Expert Guides', 'VIP Service'],
            description: 'Luxury accommodation for the ultimate trekking experience.'
        }
    ],
    'Serengeti': [
        {
            id: 'ser-1',
            name: 'Serengeti Budget Camp',
            budget: 'budget',
            price: 200,
            rating: 3.5,
            location: 'Central Serengeti',
            contact: '+255 27 254 8211',
            services: ['Basic Tents', 'Meals', 'Safari Jeeps'],
            description: 'Budget-friendly safari camping experience.'
        },
        {
            id: 'ser-2',
            name: 'Serengeti Safari Lodge',
            budget: 'mid',
            price: 350,
            rating: 4.5,
            location: 'Central Serengeti',
            contact: '+255 27 254 8400',
            services: ['Comfortable Rooms', 'Restaurant', 'Professional Guides', 'Game Drives'],
            description: 'Mid-range lodge with excellent wildlife viewing.'
        },
        {
            id: 'ser-3',
            name: 'Four Seasons Serengeti',
            budget: 'luxury',
            price: 600,
            rating: 5,
            location: 'Southern Serengeti',
            contact: '+255 27 254 8555',
            services: ['Luxury Suites', 'Private Guides', 'Fine Dining', 'Hot Air Balloons', 'Spa'],
            description: 'World-class luxury safari experience.'
        }
    ],
    'Zanzibar': [
        {
            id: 'zan-1',
            name: 'Zanzibar Beach Hostel',
            budget: 'budget',
            price: 80,
            rating: 3.5,
            location: 'Stone Town',
            contact: '+255 24 223 3452',
            services: ['Basic Rooms', 'Beach Access', 'Tours'],
            description: 'Affordable beach accommodation in historic Stone Town.'
        },
        {
            id: 'zan-2',
            name: 'Zanzibar Beach Resort',
            budget: 'mid',
            price: 200,
            rating: 4.5,
            location: 'Nungwi Beach',
            contact: '+255 24 223 3401',
            services: ['Comfortable Rooms', 'Beach Club', 'Water Sports', 'Restaurant'],
            description: 'Perfect beach resort for relaxation and water activities.'
        },
        {
            id: 'zan-3',
            name: 'Zanzibar Luxury Island Retreat',
            budget: 'luxury',
            price: 400,
            rating: 5,
            location: 'Pemba Island',
            contact: '+255 24 223 3999',
            services: ['Luxury Villas', 'Private Beach', 'Water Sports', 'Spa', 'Gourmet Dining'],
            description: 'Ultimate luxury island escape with pristine beaches.'
        }
    ],
    'Ngorongoro': [
        {
            id: 'ngo-1',
            name: 'Crater Budget Lodge',
            budget: 'budget',
            price: 120,
            rating: 3.5,
            location: 'Crater Rim',
            contact: '+255 27 297 2066',
            services: ['Basic Rooms', 'Restaurant', 'Safari Tours'],
            description: 'Budget accommodation near the Ngorongoro Crater.'
        },
        {
            id: 'ngo-2',
            name: 'Ngorongoro Crater Lodge',
            budget: 'mid',
            price: 280,
            rating: 4.5,
            location: 'Crater Rim',
            contact: '+255 27 297 2077',
            services: ['Good Rooms', 'Restaurant', 'Crater Tours', 'Wildlife Viewing'],
            description: 'Great crater views with quality safari experience.'
        },
        {
            id: 'ngo-3',
            name: 'Ngorongoro The Highlands',
            budget: 'luxury',
            price: 500,
            rating: 5,
            location: 'Crater Rim',
            contact: '+255 27 297 2088',
            services: ['Luxury Suites', 'Fine Dining', 'Private Guides', 'Photography Safaris'],
            description: 'Luxury accommodation with spectacular crater views.'
        }
    ],
    'Lake Tanganyika': [
        {
            id: 'tan-1',
            name: 'Tanganyika Beach Camp',
            budget: 'budget',
            price: 100,
            rating: 3.5,
            location: 'Kigoma',
            contact: '+255 28 280 4562',
            services: ['Basic Huts', 'Beach Access', 'Fishing'],
            description: 'Budget beach camp on beautiful Lake Tanganyika.'
        },
        {
            id: 'tan-2',
            name: 'Gombe Beach Resort',
            budget: 'mid',
            price: 220,
            rating: 4.5,
            location: 'Gombe Stream',
            contact: '+255 28 280 4580',
            services: ['Comfortable Rooms', 'Beach Club', 'Fishing Tours', 'Water Sports'],
            description: 'Relaxing resort with water activities and wildlife.'
        },
        {
            id: 'tan-3',
            name: 'Lake Tanganyika Luxury Retreat',
            budget: 'luxury',
            price: 380,
            rating: 5,
            location: 'Ujiji',
            contact: '+255 28 280 4599',
            services: ['Luxury Rooms', 'Private Beach', 'Yacht Cruises', 'Spa', 'Gourmet Dining'],
            description: 'Exclusive luxury retreat on the shores of Lake Tanganyika.'
        }
    ],
    'Tarangire': [
        {
            id: 'tar-1',
            name: 'Tarangire Budget Camp',
            budget: 'budget',
            price: 130,
            rating: 3.5,
            location: 'Near Park Gate',
            contact: '+255 27 297 3020',
            services: ['Basic Tents', 'Meals', 'Safari Jeeps'],
            description: 'Budget safari camping near Tarangire National Park.'
        },
        {
            id: 'tar-2',
            name: 'Tarangire Lodge',
            budget: 'mid',
            price: 260,
            rating: 4.5,
            location: 'Park Gate',
            contact: '+255 27 297 3040',
            services: ['Good Rooms', 'Restaurant', 'Game Drives', 'Bird Watching'],
            description: 'Quality lodge with excellent elephant viewing opportunities.'
        },
        {
            id: 'tar-3',
            name: 'Tarangire Sopa Lodge',
            budget: 'luxury',
            price: 420,
            rating: 5,
            location: 'Central Location',
            contact: '+255 27 297 3055',
            services: ['Luxury Rooms', 'Fine Dining', 'Private Guides', 'Photography Safaris'],
            description: 'Premium lodge for the ultimate Tarangire experience.'
        }
    ]
};

// Service Pricing
const servicePricing = {
    low: { label: 'Low Budget', minPrice: 50, maxPrice: 100 },
    mid: { label: 'Mid-Range', minPrice: 100, maxPrice: 250 },
    luxury: { label: 'Luxury', minPrice: 250, maxPrice: 500 }
};

// ============================================
// Fragment Navigation
// ============================================

function showFragment(fragmentId) {
    // Hide all fragments
    const fragments = document.querySelectorAll('.fragment');
    fragments.forEach(fragment => {
        fragment.classList.add('hidden');
    });

    // Show selected fragment
    const selectedFragment = document.getElementById(fragmentId);
    if (selectedFragment) {
        selectedFragment.classList.remove('hidden');
    }

    // Update progress bar
    updateProgress(fragmentId);

    // Reset forms if needed
    if (fragmentId === 'budget') {
        updateBudgetDisplay();
        calculateBudget();
    } else if (fragmentId === 'book') {
        updateBookingDisplay();
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

function updateProgress(currentFragment) {
    const progressItems = document.querySelectorAll('.progress-item');
    progressItems.forEach(item => item.classList.remove('active'));

    const progressMap = {
        'home': 'progress-home',
        'destination': 'progress-destination',
        'hotel': 'progress-hotel',
        'service': 'progress-service',
        'budget': 'progress-budget',
        'book': 'progress-book'
    };

    if (progressMap[currentFragment]) {
        document.getElementById(progressMap[currentFragment]).classList.add('active');
    }
}

// Make progress items clickable for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Initialize home fragment
    showFragment('home');
    updateSelectedDestinations();
    
    const progressItems = document.querySelectorAll('.progress-item');
    progressItems.forEach(item => {
        item.addEventListener('click', function() {
            const fragmentMap = {
                'progress-home': 'home',
                'progress-destination': 'destination',
                'progress-hotel': 'hotel',
                'progress-service': 'service',
                'progress-budget': 'budget',
                'progress-book': 'book'
            };
            
            const fragmentId = fragmentMap[this.id];
            if (fragmentId) {
                // Check if user has completed required steps
                const canNavigate = canAccessFragment(fragmentId);
                if (canNavigate) {
                    showFragment(fragmentId);
                } else {
                    alert('Please complete the previous steps first!');
                }
            }
        });
    });
});

// Check if user can access a fragment based on completion status
function canAccessFragment(targetFragment) {
    const fragmentOrder = ['home', 'destination', 'hotel', 'service', 'budget', 'book'];
    const targetIndex = fragmentOrder.indexOf(targetFragment);
    
    // Always allow access to home
    if (targetFragment === 'home') return true;
    
    // Check completion of required steps
    const conditions = {
        'destination': true, // Can always access destination from home
        'hotel': selectedDestinations.length > 0,
        'service': selectedHotels.length > 0,
        'budget': selectedService !== null,
        'book': selectedService !== null // Can access book from budget
    };
    
    return conditions[targetFragment] !== false;
}

// ============================================
// DESTINATION FRAGMENT
// ============================================

document.querySelectorAll('.destination-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const destination = this.value;
        
        if (this.checked) {
            if (!selectedDestinations.includes(destination)) {
                selectedDestinations.push(destination);
            }
        } else {
            selectedDestinations = selectedDestinations.filter(d => d !== destination);
        }
        
        updateSelectedDestinations();
        loadHotelsForDestinations();
    });
});

function updateSelectedDestinations() {
    const listElement = document.getElementById('selected-dest-list');
    
    if (selectedDestinations.length === 0) {
        listElement.innerHTML = '<p class="placeholder">No destinations selected yet</p>';
        document.getElementById('next-hotel-btn').disabled = true;
    } else {
        const tagsHTML = selectedDestinations.map(dest => 
            `<div class="destination-tag">${dest}<span class="remove" onclick="removeDestination('${dest}')">✕</span></div>`
        ).join('');
        listElement.innerHTML = tagsHTML;
        document.getElementById('next-hotel-btn').disabled = false;
    }
}

function removeDestination(destination) {
    const checkbox = document.querySelector(`input[value="${destination}"]`);
    checkbox.checked = false;
    checkbox.dispatchEvent(new Event('change'));
}

function goToHotels() {
    if (selectedDestinations.length > 0) {
        showFragment('hotel');
    }
}

// ============================================
// HOTELS FRAGMENT
// ============================================

function loadHotelsForDestinations() {
    hotelData = {};
    
    selectedDestinations.forEach(destination => {
        if (hotelsDatabase[destination]) {
            hotelData[destination] = hotelsDatabase[destination];
        }
    });
    
    displayHotels();
}

function displayHotels() {
    const container = document.getElementById('hotels-container');
    
    if (Object.keys(hotelData).length === 0) {
        container.innerHTML = '<p>No hotels available for selected destinations.</p>';
        return;
    }

    let hotelsHTML = '';

    Object.entries(hotelData).forEach(([destination, hotels]) => {
        hotels.forEach(hotel => {
            allHotels[hotel.id] = hotel;
            const stars = '⭐'.repeat(Math.floor(hotel.rating)) + (hotel.rating % 1 ? '½' : '');
            const servicesHTML = hotel.services.map(s => `<li>${s}</li>`).join('');

            hotelsHTML += `
                <div class="hotel-card" id="hotel-${hotel.id}">
                    <div class="hotel-header">
                        <h3>${hotel.name}</h3>
                        <span class="hotel-budget-tag">${hotel.budget}</span>
                    </div>
                    <div class="hotel-content">
                        <div class="rating">${stars}</div>
                        <div class="hotel-info">
                            <p><strong>Location:</strong> ${hotel.location}</p>
                            <p><strong>Price per night:</strong> $${hotel.price}</p>
                            <p><strong>Contact:</strong> ${hotel.contact}</p>
                        </div>
                        <div class="hotel-services">
                            <h4>Services:</h4>
                            <ul>${servicesHTML}</ul>
                        </div>
                    </div>
                    <div class="hotel-footer">
                        <span class="hotel-price">$${hotel.price}/night</span>
                        <button class="hotel-select-btn" onclick="selectHotel('${hotel.id}')">Select</button>
                    </div>
                </div>
            `;
        });
    });

    container.innerHTML = hotelsHTML;
}

function selectHotel(hotelId) {
    const hotelCard = document.getElementById(`hotel-${hotelId}`);
    const button = hotelCard.querySelector('.hotel-select-btn');

    // Toggle selection
    if (selectedHotels.includes(hotelId)) {
        // Deselect
        selectedHotels = selectedHotels.filter(id => id !== hotelId);
        hotelCard.classList.remove('selected');
        button.classList.remove('selected');
        button.textContent = 'Select';
    } else {
        // Select
        selectedHotels.push(hotelId);
        hotelCard.classList.add('selected');
        button.classList.add('selected');
        button.textContent = '✓ Selected';
    }

    // Update selected hotels display
    updateSelectedHotels();

    // Enable next button only if at least one hotel is selected
    document.getElementById('next-service-btn').disabled = selectedHotels.length === 0;
}

function updateSelectedHotels() {
    const listElement = document.getElementById('selected-hotels-list');
    
    if (selectedHotels.length === 0) {
        listElement.innerHTML = '<p class="placeholder">No hotels selected yet</p>';
    } else {
        const tagsHTML = selectedHotels.map(hotelId => {
            const hotel = allHotels[hotelId];
            return `<div class="hotel-tag">${hotel.name} (${hotel.budget})<span class="remove" onclick="selectHotel('${hotelId}')">✕</span></div>`;
        }).join('');
        listElement.innerHTML = tagsHTML;
    }
}

function filterHotels() {
    const filterValue = document.getElementById('budget-filter').value;
    
    document.querySelectorAll('.hotel-card').forEach(card => {
        if (filterValue === '') {
            card.style.display = '';
        } else {
            const budgetTag = card.querySelector('.hotel-budget-tag');
            card.style.display = budgetTag.textContent.toLowerCase() === filterValue ? '' : 'none';
        }
    });
}

function goToServices() {
    if (selectedHotels.length > 0) {
        showFragment('service');
    }
}

// ============================================
// TOUR SERVICES FRAGMENT
// ============================================

function selectService(element) {
    // Remove previous selection
    document.querySelectorAll('.service-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Add selection to clicked card
    element.classList.add('selected');
    selectedService = element.getAttribute('data-level');

    // Update display
    const displayElement = document.getElementById('selected-service');
    const level = servicePricing[selectedService];
    displayElement.innerHTML = `
        <p class="service-display">✓ Selected: ${level.label}</p>
        <p>Price Range: $${level.minPrice} - $${level.maxPrice} per person per night</p>
    `;

    // Enable next button
    document.getElementById('next-budget-btn').disabled = false;
}

// ============================================
// BUDGET FRAGMENT
// ============================================

function updateBudgetDisplay() {
    if (selectedHotels.length > 0) {
        const hotelNames = selectedHotels.map(id => allHotels[id].name).join(', ');
        document.getElementById('selected-hotel-display').value = hotelNames;
    }
    
    if (selectedService) {
        const serviceLevel = servicePricing[selectedService];
        document.getElementById('selected-service-display').value = serviceLevel.label;
    }
}

function calculateBudget() {
    const numPeople = parseInt(document.getElementById('num-people').value) || 1;
    const numNights = parseInt(document.getElementById('num-nights').value) || 1;

    if (selectedHotels.length === 0 || !selectedService) return;

    // Calculate cost for all selected hotels
    let totalHotelCost = 0;
    selectedHotels.forEach(hotelId => {
        const hotel = allHotels[hotelId];
        totalHotelCost += hotel.price * numNights;
    });

    const servicePriceRange = servicePricing[selectedService];
    const serviceBasePrice = (servicePriceRange.minPrice + servicePriceRange.maxPrice) / 2;
    const serviceCost = serviceBasePrice * numPeople * numNights;
    const activityCost = 100 * numNights; // Estimated park/activity fees

    const totalBudget = totalHotelCost + serviceCost + activityCost;

    // Update breakdown
    document.getElementById('hotel-cost').textContent = `$${totalHotelCost}`;
    document.getElementById('service-cost').textContent = `$${serviceBasePrice}`;
    document.getElementById('activity-cost').textContent = `$${activityCost}`;
    document.getElementById('total-budget').textContent = `$${totalBudget}`;
}

// ============================================
// BOOKING FRAGMENT
// ============================================

function updateBookingDisplay() {
    // Update summary
    document.getElementById('summary-destinations').textContent = selectedDestinations.join(', ');
    
    if (selectedHotels.length > 0) {
        const hotelNames = selectedHotels.map(id => allHotels[id].name).join(', ');
        document.getElementById('summary-hotel').textContent = hotelNames;
    }
    
    if (selectedService) {
        document.getElementById('summary-service').textContent = servicePricing[selectedService].label;
    }
    
    const numPeople = document.getElementById('num-people').value;
    const numNights = document.getElementById('num-nights').value;
    
    document.getElementById('summary-people').textContent = numPeople;
    document.getElementById('summary-nights').textContent = numNights;
    
    // Calculate and display total
    let totalHotelCost = 0;
    selectedHotels.forEach(hotelId => {
        const hotel = allHotels[hotelId];
        totalHotelCost += hotel.price * numNights;
    });

    const servicePriceRange = servicePricing[selectedService];
    const serviceBasePrice = (servicePriceRange.minPrice + servicePriceRange.maxPrice) / 2;
    const serviceCost = serviceBasePrice * numPeople * numNights;
    const activityCost = 100 * numNights;
    const totalBudget = totalHotelCost + serviceCost + activityCost;
    
    document.getElementById('summary-total').textContent = `$${totalBudget}`;
}

function submitBooking(event) {
    event.preventDefault();

    // Get form data
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const country = document.getElementById('country').value;
    const city = document.getElementById('city').value;
    const arrivalDate = document.getElementById('arrival-date').value;
    const specialRequests = document.getElementById('special-requests').value;
    const paymentMethod = document.getElementById('payment-method').value;

    // Validate all fields
    if (!firstName || !lastName || !email || !phone || !country || !city || !arrivalDate) {
        alert('Please fill in all required fields!');
        return;
    }

    // Create booking object
    const hotelNames = selectedHotels.map(id => allHotels[id].name);
    const booking = {
        personalInfo: {
            firstName,
            lastName,
            email,
            phone,
            country,
            city
        },
        travelInfo: {
            destinations: selectedDestinations.join(', '),
            hotels: hotelNames.join(', '),
            serviceLevel: servicePricing[selectedService].label,
            numPeople: document.getElementById('num-people').value,
            numNights: document.getElementById('num-nights').value,
            arrivalDate,
            specialRequests,
            paymentMethod
        },
        timestamp: new Date().toLocaleString()
    };

    // Save to localStorage
    let bookings = JSON.parse(localStorage.getItem('tourBookings')) || [];
    bookings.push(booking);
    localStorage.setItem('tourBookings', JSON.stringify(bookings));

    // Log booking details
    console.log('Booking Submitted:', booking);

    // Show success message
    document.getElementById('booking-form').classList.add('hidden');
    document.getElementById('booking-success').classList.remove('hidden');

    // Send confirmation email (simulated)
    console.log(`Confirmation email sent to ${email}`);
}

function resetAndHome() {
    // Reset all variables
    selectedDestinations = [];
    selectedHotels = []; // Reset to empty array
    selectedService = null;
    hotelData = {};
    allHotels = {};

    // Clear form
    document.getElementById('booking-form').classList.remove('hidden');
    document.getElementById('booking-success').classList.add('hidden');
    document.getElementById('booking-form').reset();

    // Uncheck all destinations
    document.querySelectorAll('.destination-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset fragment displays
    updateSelectedDestinations();
    document.getElementById('selected-service').innerHTML = '<p class="placeholder">Select a service level to continue</p>';
    document.getElementById('selected-dest-list').innerHTML = '<p class="placeholder">No destinations selected yet</p>';
    document.getElementById('selected-hotels-list').innerHTML = '<p class="placeholder">No hotels selected yet</p>';

    // Go to home
    showFragment('home');
}

// ============================================
// Initialization
// ============================================

// Note: DOMContentLoaded listener is already set up in updateProgress() function above

