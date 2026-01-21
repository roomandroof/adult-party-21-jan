// Global Variables
let currentSlide = 0;
let currentBookingStep = 1;
let bookingData = {
    name: '',
    email: '',
    country: '',
    state: '',
    city: '',
    plan: '',
    planPrice: '',
    paymentMethod: '',
    screenshot: null
};

const slides = [
    { title: 'Luxury Nude Party Experience', subtitle: 'The Ultimate Valentine\'s Celebration' },
    { title: 'Unforgettable Nights', subtitle: 'Where Luxury Meets Liberation' },
    { title: 'Pool. Dance. Freedom.', subtitle: 'Experience Pure Euphoria' },
    { title: 'Toast to Extravagance', subtitle: 'Premium Drinks & Unlimited Fun' },
    { title: 'VIP Experience', subtitle: 'Exclusive Access to Premium Areas' },
    { title: 'Luxury Meets Freedom', subtitle: 'Celebrate in Style' },
    { title: 'Night Entertainment', subtitle: 'Non-Stop Music & Dancing' },
    { title: 'Premium Celebration', subtitle: 'Make This Valentine\'s Unforgettable' }
];

const usaStates = {
    'New York': ['Manhattan', 'Yonkers', 'New Rochelle', 'White Plains', 'Mount Vernon', 'Hempstead'],
    'New Jersey': ['Jersey City', 'Hoboken', 'Newark', 'Morristown', 'Princeton', 'Montclair'],
    'Connecticut': ['Stamford', 'Greenwich', 'Norwalk', 'Bridgeport', 'New Haven', 'Danbury'],
    'California': ['Los Angeles', 'San Francisco', 'San Diego', 'San Jose', 'Sacramento', 'Oakland'],
    'Florida': ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale', 'West Palm Beach'],
    'Texas': ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth', 'El Paso'],
    'Nevada': ['Las Vegas', 'Reno', 'Henderson', 'North Las Vegas', 'Sparks', 'Carson City'],
    'Illinois': ['Chicago', 'Aurora', 'Naperville', 'Joliet', 'Rockford', 'Springfield'],
    'Pennsylvania': ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading', 'Scranton'],
    'Arizona': ['Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Scottsdale', 'Glendale'],
    'Georgia': ['Atlanta', 'Augusta', 'Columbus', 'Macon', 'Savannah', 'Athens'],
    'Colorado': ['Denver', 'Colorado Springs', 'Aurora', 'Fort Collins', 'Lakewood', 'Thornton'],
    'Washington': ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellevue', 'Kent'],
    'Massachusetts': ['Boston', 'Worcester', 'Springfield', 'Cambridge', 'Lowell', 'Brockton'],
    'Michigan': ['Detroit', 'Grand Rapids', 'Warren', 'Sterling Heights', 'Ann Arbor', 'Lansing']
};

// Age Verification
function verifyAge(isOver18) {
    if (isOver18) {
        sessionStorage.setItem('ageVerified', 'true');
        closeModal('ageVerificationModal');
        document.getElementById('bookNowBtn').style.display = 'block';
        document.getElementById('whatsappBtn').style.display = 'flex';
    } else {
        window.location.href = 'https://www.google.com';
    }
}

// Check age verification on load
window.onload = function() {
    if (sessionStorage.getItem('ageVerified') === 'true') {
        closeModal('ageVerificationModal');
        document.getElementById('bookNowBtn').style.display = 'block';
        document.getElementById('whatsappBtn').style.display = 'flex';
    }
    initSlider();
};

// Slider Functions
function initSlider() {
    const indicatorsContainer = document.getElementById('indicators');
    slides.forEach((_, index) => {
        const indicator = document.createElement('button');
        indicator.className = 'indicator' + (index === 0 ? ' active' : '');
        indicator.onclick = () => goToSlide(index);
        indicatorsContainer.appendChild(indicator);
    });
    
    setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function changeSlide(direction) {
    const slideElements = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    slideElements[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    
    slideElements[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    document.getElementById('heroTitle').textContent = slides[currentSlide].title;
    document.getElementById('heroSubtitle').textContent = slides[currentSlide].subtitle;
}

function goToSlide(index) {
    const slideElements = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    slideElements[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slideElements[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    document.getElementById('heroTitle').textContent = slides[currentSlide].title;
    document.getElementById('heroSubtitle').textContent = slides[currentSlide].subtitle;
}

// Navigation
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    if (modalId === 'bookingModal') {
        resetBooking();
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// Booking Functions
function resetBooking() {
    currentBookingStep = 1;
    bookingData = {
        name: '',
        email: '',
        country: '',
        state: '',
        city: '',
        plan: '',
        planPrice: '',
        paymentMethod: '',
        screenshot: null
    };
    
    // Clear form inputs
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('country').value = '';
    document.getElementById('state').innerHTML = '<option value="">Select State</option>';
    document.getElementById('city').innerHTML = '<option value="">Select City</option>';
    
    // Clear file upload
    document.getElementById('fileInput').value = '';
    document.getElementById('fileName').style.display = 'none';
    
    // Clear selections
    document.querySelectorAll('.plan-option, .payment-option').forEach(option => {
        option.classList.remove('selected');
    });
    document.querySelectorAll('.wallet-display').forEach(wallet => {
        wallet.style.display = 'none';
    });
    
    updateBookingStep();
}

function selectPlan(planName, price) {
    bookingData.plan = planName;
    bookingData.planPrice = price;
    openModal('bookingModal');
    goToBookingStep(3);
}

function updateBookingStep() {
    // Hide all steps
    for (let i = 1; i <= 5; i++) {
        document.getElementById('step' + i).style.display = 'none';
    }
    
    // Show current step
    document.getElementById('step' + currentBookingStep).style.display = 'block';
    document.getElementById('currentStep').textContent = currentBookingStep;
    document.getElementById('progressFill').style.width = (currentBookingStep / 5 * 100) + '%';
    
    // Update navigation buttons
    document.getElementById('btnPrev').style.display = currentBookingStep > 1 ? 'block' : 'none';
    document.getElementById('btnNext').style.display = currentBookingStep < 5 ? 'block' : 'none';
    document.getElementById('btnSubmit').style.display = currentBookingStep === 5 ? 'block' : 'none';
}

function nextStep() {
    if (validateStep()) {
        saveStepData();
        if (currentBookingStep < 5) {
            currentBookingStep++;
            updateBookingStep();
        }
    }
}

function prevStep() {
    if (currentBookingStep > 1) {
        currentBookingStep--;
        updateBookingStep();
    }
}

function goToBookingStep(step) {
    currentBookingStep = step;
    updateBookingStep();
}

function validateStep() {
    switch (currentBookingStep) {
        case 1:
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            if (!name || !email) {
                alert('Please fill in all required fields');
                return false;
            }
            if (!email.includes('@')) {
                alert('Please enter a valid email address');
                return false;
            }
            return true;
        case 2:
            const country = document.getElementById('country').value;
            const state = document.getElementById('state').value;
            const city = document.getElementById('city').value;
            if (!country || !state || !city) {
                alert('Please select your location');
                return false;
            }
            return true;
        case 3:
            if (!bookingData.plan) {
                alert('Please select a plan');
                return false;
            }
            return true;
        case 4:
            if (!bookingData.paymentMethod) {
                alert('Please select a payment method');
                return false;
            }
            return true;
        default:
            return true;
    }
}

function saveStepData() {
    switch (currentBookingStep) {
        case 1:
            bookingData.name = document.getElementById('name').value;
            bookingData.email = document.getElementById('email').value;
            break;
        case 2:
            bookingData.country = document.getElementById('country').value;
            bookingData.state = document.getElementById('state').value;
            bookingData.city = document.getElementById('city').value;
            break;
    }
}

function updateStates() {
    const country = document.getElementById('country').value;
    const stateSelect = document.getElementById('state');
    const citySelect = document.getElementById('city');
    
    stateSelect.innerHTML = '<option value="">Select State</option>';
    citySelect.innerHTML = '<option value="">Select City</option>';
    
    if (country === 'USA') {
        Object.keys(usaStates).forEach(state => {
            const option = document.createElement('option');
            option.value = state;
            option.textContent = state;
            stateSelect.appendChild(option);
        });
    }
}

function updateCities() {
    const state = document.getElementById('state').value;
    const citySelect = document.getElementById('city');
    
    citySelect.innerHTML = '<option value="">Select City</option>';
    
    if (state && usaStates[state]) {
        usaStates[state].forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        });
    }
}

function selectBookingPlan(planName, price) {
    bookingData.plan = planName;
    bookingData.planPrice = price;
    
    document.querySelectorAll('#step3 .plan-option').forEach(option => {
        option.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
}

function selectPayment(method) {
    bookingData.paymentMethod = method;
    
    document.querySelectorAll('#step4 .payment-option').forEach(option => {
        option.classList.remove('selected');
        const wallet = option.querySelector('.wallet-display');
        if (wallet) wallet.style.display = 'none';
    });
    
    event.currentTarget.classList.add('selected');
    document.getElementById(method.toLowerCase() + 'Wallet').style.display = 'block';
}

function copyAddress(address) {
    navigator.clipboard.writeText(address).then(() => {
        alert('Address copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const tempInput = document.createElement('input');
        tempInput.value = address;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        alert('Address copied to clipboard!');
    });
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file) {
        // Check file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            alert('File size must be less than 10MB');
            event.target.value = '';
            return;
        }
        
        // Check file type
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file (PNG, JPG, etc.)');
            event.target.value = '';
            return;
        }
        
        bookingData.screenshot = file;
        const fileNameDiv = document.getElementById('fileName');
        fileNameDiv.innerHTML = `<div class="file-name">✓ Screenshot uploaded successfully<br><span style="font-size: 0.875rem; opacity: 0.8;">${file.name}</span></div>`;
        fileNameDiv.style.display = 'block';
    }
}

function submitBooking() {
    if (!bookingData.screenshot) {
        alert('Please upload a payment screenshot');
        return;
    }
    
    const reference = generateReference();
    
    // Store booking data (in real app, would send to server)
    const booking = {
        reference: reference,
        ...bookingData,
        timestamp: new Date().toISOString(),
        status: 'pending'
    };
    
    console.log('Booking submitted:', booking);
    
    closeModal('bookingModal');
    
    document.getElementById('referenceCode').textContent = reference;
    
    const summaryHTML = `
        <div class="detail-row">
            <span class="detail-label">Name:</span>
            <span class="detail-value">${bookingData.name}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${bookingData.email}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Location:</span>
            <span class="detail-value">${bookingData.city}, ${bookingData.state}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Plan:</span>
            <span class="detail-value">${bookingData.plan}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Price:</span>
            <span class="detail-value">${bookingData.planPrice}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Payment Method:</span>
            <span class="detail-value">${bookingData.paymentMethod}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Event Date:</span>
            <span class="detail-value">February 14, 2026</span>
        </div>
    `;
    
    document.getElementById('bookingDetailsSummary').innerHTML = summaryHTML;
    
    openModal('successModal');
}

function generateReference() {
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return 'LUX' + timestamp + random;
}

function checkBooking() {
    const reference = document.getElementById('referenceInput').value.trim();
    const resultDiv = document.getElementById('bookingResult');
    
    if (!reference) {
        alert('Please enter a reference number');
        return;
    }
    
    // Simulate checking (in real app, would check database)
    const isValid = reference.startsWith('LUX') && reference.length >= 15;
    
    if (isValid) {
        const whatsappNumber = "15551234567"; // 👉 CHANGE TO YOUR NUMBER (NO +)
const whatsappMessage = encodeURIComponent(
    `Hello, I need help with my booking.\nReference: ${reference}`
);

resultDiv.innerHTML = `
    <div style="
        background: rgba(0, 255, 0, 0.1);
        border: 1px solid rgba(0, 255, 0, 0.3);
        border-radius: 8px;
        padding: 1.5rem;
    ">
        <h3 style="color: #4ade80; margin-bottom: 1rem;">
            ✓ Booking Found!
        </h3>

        <div class="detail-row">
            <span class="detail-label">Reference:</span>
            <span class="detail-value">${reference}</span>
        </div>

        <div class="detail-row">
            <span class="detail-label">Status:</span>
            <span class="detail-value" style="color: #4ade80;">
                Pending Confirmation
            </span>
        </div>

        <div class="detail-row">
            <span class="detail-label">Event Date:</span>
            <span class="detail-value">February 14, 2026</span>
        </div>

        <p style="
            color: rgba(255, 255, 255, 0.7);
            margin-top: 1rem;
            font-size: 0.875rem;
        ">
            We're currently reviewing your payment. You'll receive a confirmation
            email within 24–48 hours.
        </p>

        <!-- WhatsApp Button -->
        <a
            href="https://wa.me/${whatsappNumber}?text=${whatsappMessage}"
            target="_blank"
            style="
                display: block;
                margin-top: 1.5rem;
                padding: 0.9rem 1.25rem;
                background: #22c55e;
                color: #000;
                text-align: center;
                border-radius: 999px;
                font-weight: 600;
                text-decoration: none;
            "
        >
            💬 Chat on WhatsApp to Verify
        </a>
    </div>
`;
        // resultDiv.innerHTML = `
        //     <div style="background: rgba(0, 255, 0, 0.1); border: 1px solid rgba(0, 255, 0, 0.3); border-radius: 8px; padding: 1.5rem;">
        //         <h3 style="color: #4ade80; margin-bottom: 1rem;">✓ Booking Found!</h3>
        //         <div class="detail-row">
        //             <span class="detail-label">Reference:</span>
        //             <span class="detail-value">${reference}</span>
        //         </div>
        //         <div class="detail-row">
        //             <span class="detail-label">Status:</span>
        //             <span class="detail-value" style="color: #4ade80;">Pending Confirmation</span>
        //         </div>
        //         <div class="detail-row">
        //             <span class="detail-label">Event Date:</span>
        //             <span class="detail-value">February 14, 2026</span>
        //         </div>
        //         <p style="color: rgba(255, 255, 255, 0.7); margin-top: 1rem; font-size: 0.875rem;">
        //             We're currently reviewing your payment. You'll receive a confirmation email within 24-48 hours.
        //         </p>
        //     </div>
        // `;
    } else {
        resultDiv.innerHTML = `
            <div style="background: rgba(220, 38, 38, 0.1); border: 1px solid rgba(220, 38, 38, 0.3); border-radius: 8px; padding: 1.5rem;">
                <h3 style="color: #fca5a5; margin-bottom: 1rem;">✗ Booking Not Found</h3>
                <p style="color: rgba(255, 255, 255, 0.7); font-size: 0.875rem;">
                    The reference number "${reference}" was not found in our system. Please check your reference number and try again.
                </p>
                <p style="color: rgba(255, 255, 255, 0.7); font-size: 0.875rem; margin-top: 1rem;">
                    If you continue to have issues, please contact our Whatsapp/Support Team. 
                </p>
            </div>
        `;
    }
    
    resultDiv.style.display = 'block';
}

// Initialize on page load
updateBookingStep();