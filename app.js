/* ═══════════════════════════════════════════════════════
   GH RENTALS — Application Logic
   ═══════════════════════════════════════════════════════ */

/* ─── CONFIG ─── */
const CONFIG = {
  paystackKey: 'pk_test_8aa2781eaff1d83fc629fe1a856f7ceaadab00dd',
  currency: 'GHS',
  rates:   { GHS: 1, USD: 0.065, GBP: 0.052, EUR: 0.060, NGN: 100 },
  symbols: { GHS: '₵', USD: '$', GBP: '£', EUR: '€', NGN: '₦' },
  names:   { GHS: 'Ghana Cedi', USD: 'US Dollar', GBP: 'British Pound', EUR: 'Euro', NGN: 'Nigerian Naira' },
  flags:   { GHS: '🇬🇭', USD: '🇺🇸', GBP: '🇬🇧', EUR: '🇪🇺', NGN: '🇳🇬' },
  decimals:{ GHS: 0, USD: 2, GBP: 2, EUR: 2, NGN: 0 },
};

/* ─── FLEET DATA ─── */
const FLEET = [
  {
    id: 'highlander',
    name: 'Toyota Highlander',
    category: 'suv',
    year: 2022,
    seats: 7,
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Graphite Gray',
    prices: { self: 1200, chauffeur: 1500 },
    image: 'images/highlander.jpg',
    placeholder: { gradient: 'linear-gradient(135deg,#2C3E50,#4A6071)', emoji: '🚙' },
    badge: 'Most Popular',
    badgeClass: 'badge-gold',
    features: [
      '7 Comfortable Seats', 'Full Climate Control AC', 'Bluetooth & USB',
      'Rear-View Camera', 'Spacious Cargo Boot', 'Cruise Control',
      'LED Headlights', 'Push-Button Start'
    ],
    description: 'The Toyota Highlander is the ultimate choice for family travel and group excursions across Ghana. This powerful 7-seater SUV combines comfort, reliability, and versatility to handle everything from Accra\'s city streets to regional highways. With its spacious three-row seating, generous cargo space, and advanced safety features, the Highlander ensures every journey is smooth and memorable. Perfect for weddings, corporate events, airport transfers, and inter-city travel.',
    highlights: ['7 Seats', 'SUV', '2022', 'Auto'],
  },
  {
    id: 'tucson',
    name: 'Hyundai Tucson',
    category: 'suv',
    year: 2023,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Ocean Blue',
    prices: { self: 900, chauffeur: 1100 },
    image: 'images/tucson.jpg',
    placeholder: { gradient: 'linear-gradient(135deg,#1565C0,#42A5F5)', emoji: '🚙' },
    badge: 'New Arrival',
    badgeClass: 'badge-blue',
    features: [
      '5 Seats', 'Panoramic Sunroof', 'Apple CarPlay & Android Auto',
      'Lane Keeping Assist', 'Blind Spot Monitor', 'Heated Seats',
      'Smart Cruise Control', 'Premium Sound System'
    ],
    description: 'Experience the perfect blend of style and technology with the 2023 Hyundai Tucson. This award-winning compact SUV features bold exterior styling, a tech-forward interior with a large touchscreen display, and advanced driver assistance systems. The Tucson offers a premium driving experience with its smooth automatic transmission, comfortable cabin, and impressive fuel economy. Ideal for both business travel and weekend getaways across Ghana\'s scenic landscapes.',
    highlights: ['5 Seats', 'SUV', '2023', 'Auto'],
  },
  {
    id: 'crv',
    name: 'Honda CR-V',
    category: 'suv',
    year: 2022,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Steel Blue',
    prices: { self: 950, chauffeur: 1150 },
    image: 'images/crv.jpg',
    placeholder: { gradient: 'linear-gradient(135deg,#263238,#546E7A)', emoji: '🚙' },
    badge: 'Best Value',
    badgeClass: 'badge-green',
    features: [
      '5 Seats', 'Honda Sensing Safety Suite', 'Apple CarPlay & Android Auto',
      'Rear Camera with Dynamic Lines', 'Hands-Free Power Tailgate',
      'Wi-Fi Hotspot', 'Remote Engine Start', 'Leather Seats'
    ],
    description: 'The Honda CR-V is one of the world\'s best-selling SUVs — and for good reason. Combining practicality with refinement, it offers a spacious, well-appointed cabin with class-leading cargo space. The CR-V\'s responsive handling and efficient engine make it equally at home in Accra traffic or on the open road to Kumasi, Cape Coast, or Tamale. Honda\'s Sensing safety suite provides confidence at every turn.',
    highlights: ['5 Seats', 'SUV', '2022', 'Auto'],
  },
  {
    id: 'elantra',
    name: 'Hyundai Elantra',
    category: 'sedan',
    year: 2023,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Phantom Black',
    prices: { self: 800, chauffeur: 1000 },
    image: 'images/elantra.jpg',
    placeholder: { gradient: 'linear-gradient(135deg,#1a1a2e,#16213e)', emoji: '🚗' },
    badge: 'Executive',
    badgeClass: 'badge-dark',
    features: [
      '5 Seats', 'Premium Leather Interior', '10.25" Touchscreen',
      'Wireless Charging Pad', 'Bose Premium Audio', 'LED Ambient Lighting',
      'Smart Park Assist', 'Rear Cross-Traffic Alert'
    ],
    description: 'The Hyundai Elantra brings executive sedan sophistication to your Ghana travels. With its sleek Phantom Black exterior and premium interior featuring leather seats and ambient lighting, the Elantra makes a powerful impression whether you\'re heading to a business meeting, airport run, or special event. The 10.25" touchscreen keeps you connected, while advanced safety features keep you protected on every road.',
    highlights: ['5 Seats', 'Sedan', '2023', 'Auto'],
  },
  {
    id: 'santafe',
    name: 'Hyundai Santa Fe',
    category: 'suv',
    year: 2022,
    seats: 7,
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Shimmering Silver',
    prices: { self: 1100, chauffeur: 1350 },
    image: 'images/santafe.jpg',
    placeholder: { gradient: 'linear-gradient(135deg,#546E7A,#90A4AE)', emoji: '🚙' },
    badge: 'Premium SUV',
    badgeClass: 'badge-silver',
    features: [
      '7 Seats', 'Panoramic Sunroof', 'Remote Smart Parking',
      'Highway Driving Assist', 'Surround View Monitor',
      'Ventilated Front Seats', 'Head-Up Display', 'Wireless Charging'
    ],
    description: 'The Hyundai Santa Fe is the epitome of premium family SUVs. Offering three rows of sophisticated seating in a refined interior, the Santa Fe delivers luxury travel for up to 7 passengers. Perfect for weddings, corporate events, or family road trips across all regions of Ghana. The Santa Fe\'s advanced safety technologies and powerful engine ensure a confident and thoroughly comfortable journey wherever the road takes you.',
    highlights: ['7 Seats', 'SUV', '2022', 'Auto'],
  },
  {
    id: 'escape',
    name: 'Ford Escape',
    category: 'suv',
    year: 2023,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Arctic Gray',
    prices: { self: 850, chauffeur: 1050 },
    image: 'images/escape.jpg',
    placeholder: { gradient: 'linear-gradient(135deg,#37474F,#607D8B)', emoji: '🚙' },
    badge: 'Sporty Pick',
    badgeClass: 'badge-blue',
    features: [
      '5 Seats', 'SYNC 4 Infotainment', 'Ford Co-Pilot360',
      'Hands-Free Liftgate', 'Intelligent AWD', 'Wireless Phone Charging',
      'B&O Sound System', 'Adaptive Cruise Control'
    ],
    description: 'The Ford Escape combines sporty styling with practical versatility and impressive performance. Ford\'s Co-Pilot360 driver assistance suite — featuring automatic emergency braking, lane centering, and adaptive cruise control — provides added confidence on every Ghana road. With its spacious cargo area and comfortable cabin, the Escape is perfect for both city commuting and regional road trips.',
    highlights: ['5 Seats', 'SUV', '2023', 'Auto'],
  },
];

/* ─── ADD-ONS DATA ─── */
const ADDONS = [
  { id: 'airport',   name: 'Airport Transfer',     desc: 'Pickup/drop-off at Kotoka International Airport',  price: 150,  per: 'flat fee', icon: '✈️', perDay: false },
  { id: 'fuel',      name: 'Full Tank Package',     desc: 'Vehicle delivered with a full tank of fuel',        price: 250,  per: 'flat fee', icon: '⛽', perDay: false },
  { id: 'childseat', name: 'Child Safety Seat',     desc: 'Certified infant or toddler car seat',              price: 50,   per: 'per day',  icon: '👶', perDay: true  },
  { id: 'gps',       name: 'GPS Navigation',        desc: 'Portable GPS device pre-loaded with Ghana maps',    price: 30,   per: 'per day',  icon: '🗺️', perDay: true  },
  { id: 'driver',    name: 'Extra Driver',          desc: 'Register an additional authorised driver',          price: 100,  per: 'flat fee', icon: '👤', perDay: false },
  { id: 'regional',  name: 'Regional Travel Pass',  desc: 'Travel outside Greater Accra to any region',       price: 200,  per: 'per day',  icon: '🛣️', perDay: true  },
  { id: 'wifi',      name: 'In-Car Wi-Fi Hotspot',  desc: 'Mobile internet router for the full rental period', price: 80,   per: 'flat fee', icon: '📶', perDay: false },
  { id: 'clean',     name: 'Deep Clean Service',    desc: 'Professional interior valet upon return',           price: 60,   per: 'flat fee', icon: '✨', perDay: false },
];

/* ─── FAQ DATA ─── */
const FAQ = [
  { q: 'What documents do I need for self-drive rental?',
    a: 'You need a valid Ghana Card or Passport, a valid driver\'s license (Ghana or international), and a credit/debit card for the security deposit. Drivers must be at least 25 years old with a minimum of 2 years driving experience.' },
  { q: 'Is insurance included in the rental price?',
    a: 'Yes. All our vehicles come with comprehensive third-party insurance. In the event of an accident, a damage excess (deductible) will apply. Full collision damage waiver (CDW) is available as an optional upgrade.' },
  { q: 'Can I travel outside of Accra?',
    a: 'Yes! We cover all 16 regions of Ghana. For inter-city or regional travel, please add our Regional Travel Pass (GHS 200/day) to your booking. This covers additional mileage and ensures you have full support throughout Ghana.' },
  { q: 'What is the minimum rental period?',
    a: 'The minimum rental period is 1 day (24 hours). Weekly and monthly rates are available with significant discounts — contact us for long-term rental quotes.' },
  { q: 'How does airport pickup work?',
    a: 'Add the Airport Transfer add-on when booking. Our driver or vehicle will be waiting at the Kotoka International Airport arrivals hall at your confirmed flight time. Please provide your flight number when booking.' },
  { q: 'What happens if the car breaks down?',
    a: 'All our vehicles include 24/7 roadside assistance. Call our emergency line immediately and we will dispatch assistance or a replacement vehicle as quickly as possible, at no extra cost to you.' },
  { q: 'Is there a security deposit?',
    a: 'Yes, a refundable security deposit of GHS 500–1,500 (depending on vehicle class) is required at pickup. This is fully refunded within 3–5 business days after the vehicle is returned in good condition.' },
  { q: 'What payment methods do you accept?',
    a: 'We accept Mobile Money (MTN MoMo, Vodafone Cash, AirtelTigo Money), Visa/Mastercard, and bank transfers. All online payments are processed securely through Paystack.' },
  { q: 'Can I cancel or modify my booking?',
    a: 'Free cancellation is available up to 24 hours before your pickup time. Cancellations within 24 hours will incur a 50% fee. Modifications (date changes, add-ons) are welcome subject to availability.' },
  { q: 'Do you offer long-term rental discounts?',
    a: 'Absolutely! Rentals of 7 days or more receive a 10% discount. Monthly rentals (30+ days) receive a 20% discount. Contact us for corporate fleet packages.' },
];

/* ─── T&C DATA ─── */
const TC = {
  chauffeur: {
    title: 'Chauffeured Rental Terms & Conditions',
    sections: [
      { heading: '1. Service Agreement', body: 'By booking a chauffeured vehicle with Gh Rentals, the Client ("you") agrees to these terms. The service is provided by Gh Rentals ("we/us") and includes a professional driver ("Chauffeur") assigned to your confirmed booking.' },
      { heading: '2. Driver Conduct', body: 'Our Chauffeurs are professional, licensed, and vetted. They will dress appropriately, maintain confidentiality, and drive safely at all times. Any complaints about driver conduct must be reported to us within 24 hours of the journey.' },
      { heading: '3. Passenger Safety', body: 'All passengers must wear seat belts at all times. Clients are responsible for the conduct of their passengers. Smoking, consumption of food, and alcohol are not permitted inside the vehicle unless expressly agreed in advance.' },
      { heading: '4. Journey Scope', body: 'The booked service covers travel within the confirmed itinerary. Additional destinations or extended journeys beyond the agreed scope will incur additional charges, billed at GHS 150 per hour or GHS 200 per 50km, whichever is greater.' },
      { heading: '5. Waiting Time', body: 'The first 15 minutes of waiting time are complimentary. Thereafter, waiting time is charged at GHS 50 per 30 minutes. For airport pickups, we allow 60 minutes of complimentary waiting after the confirmed flight landing time.' },
      { heading: '6. Cancellation Policy', body: 'Cancellations made more than 24 hours before the scheduled pickup are fully refunded. Cancellations within 24 hours forfeit 50% of the booking amount. No-shows forfeit the full amount.' },
      { heading: '7. Payment Terms', body: 'Full payment is required at the time of booking. For bookings over GHS 3,000, a 50% deposit is accepted with the balance due 48 hours before service. All prices are quoted in Ghana Cedis (GHS).' },
      { heading: '8. Vehicle Substitution', body: 'We reserve the right to substitute the booked vehicle with one of equal or superior class in the event of unforeseen circumstances, at no additional cost to the client.' },
      { heading: '9. Damage & Soiling', body: 'The client is liable for any damage to the vehicle\'s interior or exterior caused by passengers, including excessive soiling requiring professional cleaning (minimum GHS 150 charge).' },
      { heading: '10. Force Majeure', body: 'Gh Rentals will not be liable for failure to provide services due to circumstances beyond our control, including but not limited to severe weather, civil unrest, road closures, or mechanical failures beyond reasonable prevention.' },
      { heading: '11. Governing Law', body: 'These terms are governed by the laws of the Republic of Ghana. Any disputes shall be resolved through the courts of the Republic of Ghana, Accra jurisdiction.' },
    ]
  },
  self: {
    title: 'Self-Drive Rental Terms & Conditions',
    sections: [
      { heading: '1. Driver Requirements', body: 'The primary driver must be the person who made the booking. All drivers must hold a valid Ghana Driver\'s License or International Driving Permit. Only drivers listed at the time of booking are authorised to operate the vehicle.' },
      { heading: '2. Age Requirements', body: 'The minimum age for self-drive rental is 25 years. Drivers aged 25–30 may be subject to a Young Driver Surcharge of GHS 100/day. Maximum age is 70 years. Exceptions require prior written approval.' },
      { heading: '3. Valid Documentation', body: 'At vehicle collection, you must present: (a) Valid Ghana Card or Passport; (b) Valid Driver\'s License; (c) Booking confirmation; (d) Payment card or Mobile Money details for security deposit.' },
      { heading: '4. Security Deposit', body: 'A refundable security deposit is required at pickup: Sedan (GHS 500), Compact SUV (GHS 800), Full-Size SUV (GHS 1,500). This will be held for the duration of the rental and released within 3–5 business days of a satisfactory return.' },
      { heading: '5. Insurance Coverage', body: 'The rental includes third-party liability insurance. A collision damage waiver (CDW) limits your liability for damage to the vehicle. The excess (deductible) is GHS 1,000–2,500 depending on vehicle class. You are fully liable for damage if driving under the influence.' },
      { heading: '6. Fuel Policy', body: 'Vehicles are provided with a full tank and must be returned with a full tank. If returned below the full level, a fuelling charge of GHS 50 plus current fuel cost will be deducted from the deposit.' },
      { heading: '7. Mileage', body: 'Daily rentals include up to 250km per day. Excess mileage is charged at GHS 2/km. Weekly rentals include 1,500km. Monthly rentals are unlimited mileage within Ghana.' },
      { heading: '8. Permitted Use', body: 'The vehicle may only be used on public roads within Ghana that are maintained to a reasonable standard. Off-road driving, rally events, racing, and driving on beaches or riverbeds are strictly prohibited.' },
      { heading: '9. Prohibited Use', body: 'The vehicle must not be: used for hire or reward (taxi, Uber etc.); driven by an unauthorised driver; used to transport hazardous materials; or taken outside Ghana without our written consent.' },
      { heading: '10. Traffic Violations', body: 'The renter is solely responsible for all traffic fines, tolls, and parking charges incurred during the rental period. Any fines processed through our registration will be charged to you plus a GHS 50 administration fee.' },
      { heading: '11. Accident Reporting', body: 'In the event of an accident: (a) Contact local police immediately; (b) Call our 24/7 emergency line; (c) Do not admit fault; (d) Take photos of all vehicles involved; (e) Obtain the third party\'s details. Failure to report an accident immediately voids all insurance cover.' },
      { heading: '12. Vehicle Return', body: 'Vehicles must be returned to the agreed location at the agreed time. Late returns are charged at the hourly rate (1/8th of the daily rate per hour). Vehicles returned more than 3 hours late without notice will be charged a full additional day.' },
      { heading: '13. Vehicle Condition', body: 'Vehicles must be returned in the same condition as received, barring normal wear. A pre-rental inspection report will be signed by both parties. Any new damage will be assessed and charged accordingly.' },
      { heading: '14. Cancellation Policy', body: 'Free cancellation up to 24 hours before pickup for a full refund. Cancellations within 24 hours: 50% fee. Cancellations within 2 hours or no-shows: 100% fee. All cancellations must be made in writing (WhatsApp or email).' },
      { heading: '15. Governing Law', body: 'This agreement is governed by the laws of the Republic of Ghana. Any dispute arising from this agreement shall be subject to the exclusive jurisdiction of the courts of Ghana.' },
    ]
  }
};

/* ─── BOOKING STATE ─── */
let bookingState = {
  car: null,
  pickup: null,
  returnDate: null,
  days: 0,
  type: 'self',
  location: '',
  addons: [],
  name: '',
  phone: '',
  email: '',
  idNum: '',
  total: 0,
};

/* ═══════════════════════════════════════════════════════
   CURRENCY
   ═══════════════════════════════════════════════════════ */
function fmtPrice(ghsAmount) {
  const c = CONFIG.currency;
  const val = ghsAmount * CONFIG.rates[c];
  const dec = CONFIG.decimals[c];
  const sym = CONFIG.symbols[c];
  return sym + val.toLocaleString('en-GH', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function setCurrency(code) {
  CONFIG.currency = code;
  document.querySelectorAll('.currency-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.currency === code);
  });
  document.getElementById('current-currency-flag').textContent = CONFIG.flags[code];
  document.getElementById('current-currency-code').textContent = code;
  renderCars();
  renderAddons();
  updateBookingPrices();
}

/* ═══════════════════════════════════════════════════════
   RENDER CARS
   ═══════════════════════════════════════════════════════ */
let activeFilter = 'all';
let activeSearch = null;

function getAdminCars() {
  try {
    const stored = localStorage.getItem('ghrentals_cars');
    if (stored) return JSON.parse(stored);
  } catch(e) {}
  return null;
}

function getCars() {
  const admin = getAdminCars();
  return FLEET.map(car => {
    if (admin && admin[car.id]) return { ...car, ...admin[car.id] };
    return car;
  });
}

function getAvailability(carId, pickup, returnDate) {
  try {
    const bookings = JSON.parse(localStorage.getItem('ghrentals_bookings') || '[]');
    return !bookings.some(b => b.carId === carId && b.status !== 'cancelled' &&
      !(returnDate <= b.pickup || pickup >= b.returnDate));
  } catch(e) { return true; }
}

function renderCars(filter) {
  if (filter !== undefined) activeFilter = filter;
  const cars = getCars();
  const grid = document.getElementById('cars-grid');
  grid.innerHTML = '';

  let filtered = cars.filter(c => activeFilter === 'all' || c.category === activeFilter);

  if (activeSearch) {
    const { pickup, returnDate, type } = activeSearch;
    filtered = filtered.map(c => ({ ...c, _avail: getAvailability(c.id, pickup, returnDate) }));
  }

  filtered.forEach((car, i) => {
    const unavail = car._avail === false;
    const price = car.prices.self;
    const adminData = (getAdminCars() || {})[car.id] || {};
    const imgSrc = adminData.image || car.image;

    const card = document.createElement('div');
    card.className = `car-card reveal ${unavail ? 'unavailable' : ''}`;
    card.style.animationDelay = `${i * 0.07}s`;

    card.innerHTML = `
      <div class="car-img-wrap">
        <img src="${imgSrc}" alt="${car.name}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="car-img-placeholder" style="display:none;background:${car.placeholder.gradient}">
          <span>${car.placeholder.emoji}</span>
          <span>${car.name}</span>
        </div>
        <div class="car-badge ${car.badgeClass}">${car.badge}</div>
        ${unavail ? '<div class="unavail-label">UNAVAILABLE</div>' : ''}
      </div>
      <div class="car-body">
        <div class="car-name">${car.name}</div>
        <div class="car-specs">
          ${car.highlights.map(h => `<span class="car-spec">${h}</span>`).join('')}
        </div>
        <div class="car-price-row">
          <div>
            <div class="car-price-label">From / day</div>
            <div class="car-price" data-ghs="${price}">
              ${fmtPrice(price)}
            </div>
          </div>
          <div style="text-align:right">
            <div class="car-price-label">Chauffeured</div>
            <div style="font-family:'Montserrat',sans-serif;font-weight:700;font-size:14px;color:var(--text2)" data-ghs="${car.prices.chauffeur}">
              ${fmtPrice(car.prices.chauffeur)}/day
            </div>
          </div>
        </div>
        <div class="car-actions">
          <button class="btn-details" onclick="openCarDetail('${car.id}')">Details</button>
          <button class="btn-book-car" onclick="openBooking('${car.id}')">Book Now</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
    setTimeout(() => card.classList.add('visible'), 50 + i * 70);
  });
}

/* ═══════════════════════════════════════════════════════
   CAR DETAIL MODAL
   ═══════════════════════════════════════════════════════ */
function openCarDetail(carId) {
  const car = getCars().find(c => c.id === carId);
  if (!car) return;

  const adminData = (getAdminCars() || {})[car.id] || {};
  const imgSrc = adminData.image || car.image;

  const content = document.getElementById('modal-car-content');
  content.innerHTML = `
    <img src="${imgSrc}" class="car-detail-img" alt="${car.name}"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
    <div class="car-detail-img-placeholder" style="display:none;background:${car.placeholder.gradient}">${car.placeholder.emoji}</div>
    <div class="car-detail-body">
      <div class="car-detail-header">
        <div>
          <div class="car-detail-title">${car.name}</div>
          <div class="car-detail-year">${car.year} · ${car.color} · ${car.transmission}</div>
        </div>
        <div class="car-detail-prices">
          <div class="price-row">
            <div class="price-item">Self-Drive: <strong>${fmtPrice(car.prices.self)}</strong>/day</div>
            <div class="price-item">Chauffeured: <strong>${fmtPrice(car.prices.chauffeur)}</strong>/day</div>
          </div>
        </div>
      </div>
      <p class="car-detail-desc">${car.description}</p>
      <div class="car-features-title">Key Features</div>
      <div class="car-features-list">
        ${car.features.map(f => `<div class="car-feature-item">${f}</div>`).join('')}
      </div>
      <button class="btn-book-detail" onclick="closeModal('modal-car'); openBooking('${car.id}')">
        Book This Vehicle →
      </button>
    </div>
  `;
  openModal('modal-car');
}

/* ═══════════════════════════════════════════════════════
   RENDER ADD-ONS
   ═══════════════════════════════════════════════════════ */
function renderAddons() {
  const grid = document.getElementById('addons-grid');
  if (!grid) return;
  grid.innerHTML = ADDONS.map((a, i) => `
    <div class="addon-card reveal" style="transition-delay:${i * 0.05}s">
      <div class="addon-icon">${a.icon}</div>
      <div class="addon-name">${a.name}</div>
      <div class="addon-desc">${a.desc}</div>
      <div class="addon-price">${fmtPrice(a.price)}</div>
      <div class="addon-per">${a.per}</div>
    </div>
  `).join('');
  observeReveal();
}

/* ═══════════════════════════════════════════════════════
   RENDER FAQ
   ═══════════════════════════════════════════════════════ */
function renderFAQ() {
  const list = document.getElementById('faq-list');
  if (!list) return;
  list.innerHTML = FAQ.map((item, i) => `
    <div class="faq-item reveal" onclick="toggleFAQ(this)" style="transition-delay:${i * 0.04}s">
      <div class="faq-question">
        ${item.q}
        <svg class="faq-chevron" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/>
        </svg>
      </div>
      <div class="faq-answer">${item.a}</div>
    </div>
  `).join('');
  observeReveal();
}

function toggleFAQ(el) {
  const isOpen = el.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) el.classList.add('open');
}

/* ═══════════════════════════════════════════════════════
   SEARCH
   ═══════════════════════════════════════════════════════ */
function searchCars() {
  const pickup = document.getElementById('search-pickup').value;
  const ret = document.getElementById('search-return').value;
  const type = document.getElementById('search-type').value;

  if (!pickup || !ret) {
    alert('Please select both pickup and return dates.');
    return;
  }
  if (ret <= pickup) {
    alert('Return date must be after pickup date.');
    return;
  }

  activeSearch = { pickup, returnDate: ret };
  activeFilter = type === 'all' ? 'all' : type;
  renderCars();

  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === activeFilter);
  });

  document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
}

/* ═══════════════════════════════════════════════════════
   BOOKING FLOW
   ═══════════════════════════════════════════════════════ */
function openBooking(carId) {
  const car = getCars().find(c => c.id === carId);
  if (!car) return;

  bookingState = {
    car,
    pickup: '',
    returnDate: '',
    days: 0,
    type: 'self',
    location: '',
    addons: [],
    name: '',
    phone: '',
    email: '',
    idNum: '',
    total: 0,
  };

  // Pre-fill from search if available
  if (activeSearch) {
    document.getElementById('bk-pickup').value = activeSearch.pickup;
    document.getElementById('bk-return').value = activeSearch.returnDate;
  } else {
    document.getElementById('bk-pickup').value = '';
    document.getElementById('bk-return').value = '';
  }

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('bk-pickup').min = today;
  document.getElementById('bk-return').min = today;

  // Rental prices
  document.getElementById('self-price').textContent = fmtPrice(car.prices.self) + '/day';
  document.getElementById('chauffeur-price').textContent = fmtPrice(car.prices.chauffeur) + '/day';

  // Car summary
  const adminData = (getAdminCars() || {})[car.id] || {};
  const imgSrc = adminData.image || car.image;
  document.getElementById('booking-car-summary').innerHTML = `
    <img src="${imgSrc}" class="bk-car-img" alt="${car.name}"
      onerror="this.style.display='none'">
    <div>
      <div class="bk-car-name">${car.name}</div>
      <div class="bk-car-type">${car.year} · ${car.category.toUpperCase()} · ${car.transmission}</div>
    </div>
  `;

  // Render addons checklist
  renderAddonsChecklist();

  // Reset radio
  document.querySelector('input[name="rental-type"][value="self"]').checked = true;

  // Reset payment message
  const pm = document.getElementById('pay-message');
  pm.style.display = 'none'; pm.textContent = '';

  // Reset TC checkbox
  document.getElementById('tc-agree').checked = false;

  goToStep(1, true);
  openModal('modal-booking');
}

function renderAddonsChecklist() {
  const list = document.getElementById('addons-check-list');
  list.innerHTML = ADDONS.map(a => `
    <label class="addon-check-item" onclick="toggleAddon(this,'${a.id}')">
      <div class="addon-check-box" id="cb-${a.id}"></div>
      <div class="addon-check-info">
        <div class="addon-check-name">${a.icon} ${a.name}</div>
        <div class="addon-check-desc">${a.desc}</div>
      </div>
      <div style="text-align:right">
        <div class="addon-check-price">${fmtPrice(a.price)}</div>
        <div class="addon-check-per">${a.per}</div>
      </div>
    </label>
  `).join('');
}

function toggleAddon(el, id) {
  el.classList.toggle('selected');
  const box = document.getElementById('cb-' + id);
  if (el.classList.contains('selected')) {
    box.textContent = '✓';
    if (!bookingState.addons.includes(id)) bookingState.addons.push(id);
  } else {
    box.textContent = '';
    bookingState.addons = bookingState.addons.filter(a => a !== id);
  }
  updateStep2Price();
}

function goToStep(step, reset) {
  if (!reset) {
    if (step === 2 && !validateStep1()) return;
    if (step === 3) {
      if (!validateStep1()) { goToStep(1); return; }
      buildBookingSummary();
    }
  }

  document.querySelectorAll('.booking-step').forEach(s => {
    s.style.display = 'none';
    s.classList.remove('active');
  });
  const el = document.getElementById('step-' + step);
  el.style.display = 'block';
  el.classList.add('active');

  // Progress
  document.querySelectorAll('.progress-step').forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i + 1 === step) s.classList.add('active');
    else if (i + 1 < step) s.classList.add('done');
  });
  document.querySelectorAll('.progress-line').forEach((l, i) => {
    l.classList.toggle('done', i + 1 < step);
  });

  if (step === 1) updateStep1Price();
  if (step === 2) updateStep2Price();
}

function validateStep1() {
  const pickup = document.getElementById('bk-pickup').value;
  const ret = document.getElementById('bk-return').value;

  if (!pickup || !ret) { alert('Please select both pickup and return dates.'); return false; }
  if (ret <= pickup) { alert('Return date must be after pickup date.'); return false; }

  const p = new Date(pickup);
  const r = new Date(ret);
  bookingState.days = Math.ceil((r - p) / (1000 * 60 * 60 * 24));
  bookingState.pickup = pickup;
  bookingState.returnDate = ret;
  bookingState.type = document.querySelector('input[name="rental-type"]:checked').value;
  bookingState.location = document.getElementById('bk-location').value;

  const avail = getAvailability(bookingState.car.id, pickup, ret);
  if (!avail) { alert('Sorry, this vehicle is not available for those dates. Please choose different dates.'); return false; }

  return true;
}

function updateStep1Price() {
  const pickup = document.getElementById('bk-pickup').value;
  const ret = document.getElementById('bk-return').value;
  const el = document.getElementById('step1-price');

  if (pickup && ret && ret > pickup && bookingState.car) {
    const p = new Date(pickup);
    const r = new Date(ret);
    const days = Math.ceil((r - p) / (1000 * 60 * 60 * 24));
    const type = document.querySelector('input[name="rental-type"]:checked').value;
    const rate = bookingState.car.prices[type];
    const sub = rate * days;
    el.textContent = `${days} day${days > 1 ? 's' : ''} × ${fmtPrice(rate)}/day = ${fmtPrice(sub)} (excl. add-ons)`;
    el.classList.add('visible');
  } else {
    el.classList.remove('visible');
  }
}

function updateStep2Price() {
  const el = document.getElementById('step2-price');
  if (!bookingState.days || !bookingState.car) { el.classList.remove('visible'); return; }

  const rate = bookingState.car.prices[bookingState.type];
  let addonsTotal = 0;
  bookingState.addons.forEach(id => {
    const a = ADDONS.find(x => x.id === id);
    if (a) addonsTotal += a.perDay ? a.price * bookingState.days : a.price;
  });
  const carTotal = rate * bookingState.days;
  const grand = carTotal + addonsTotal;
  bookingState.total = grand;

  el.innerHTML = `Subtotal: ${fmtPrice(carTotal)} + Add-ons: ${fmtPrice(addonsTotal)} = <strong>Total: ${fmtPrice(grand)}</strong>`;
  el.classList.add('visible');
}

function updateBookingPrices() {
  if (!bookingState.car) return;
  document.getElementById('self-price').textContent = fmtPrice(bookingState.car.prices.self) + '/day';
  document.getElementById('chauffeur-price').textContent = fmtPrice(bookingState.car.prices.chauffeur) + '/day';
  updateStep1Price();
  updateStep2Price();
}

function buildBookingSummary() {
  const { car, pickup, returnDate, days, type, addons, location } = bookingState;
  if (!car) return;

  const rate = car.prices[type];
  let addonsTotal = 0;
  const addonLines = addons.map(id => {
    const a = ADDONS.find(x => x.id === id);
    if (!a) return '';
    const cost = a.perDay ? a.price * days : a.price;
    addonsTotal += cost;
    return `<div class="summary-row"><span>${a.icon} ${a.name}</span><span class="summary-amount">${fmtPrice(cost)}</span></div>`;
  }).join('');

  const carTotal = rate * days;
  const grand = carTotal + addonsTotal;
  bookingState.total = grand;

  const locLabels = {
    'accra-airport': 'Kotoka International Airport',
    'accra-east': 'East Legon / Airport Residential',
    'accra-osu': 'Osu / Cantonments',
    'accra-tema': 'Tema, Greater Accra',
    'kumasi': 'Kumasi',
    'cape-coast': 'Cape Coast',
    'takoradi': 'Takoradi',
    'other': 'Other (to be confirmed)',
  };

  const el = document.getElementById('booking-summary');
  el.innerHTML = `
    <div class="summary-title">Booking Summary</div>
    <div class="summary-row"><span>${car.name}</span><span class="summary-amount"></span></div>
    <div class="summary-row"><span>Rental type</span><span class="summary-amount">${type === 'self' ? '🔑 Self-Drive' : '🎩 Chauffeured'}</span></div>
    <div class="summary-row"><span>Pickup</span><span class="summary-amount">${pickup}</span></div>
    <div class="summary-row"><span>Return</span><span class="summary-amount">${returnDate}</span></div>
    <div class="summary-row"><span>Duration</span><span class="summary-amount">${days} day${days > 1 ? 's' : ''}</span></div>
    <div class="summary-row"><span>Location</span><span class="summary-amount">${locLabels[location] || location}</span></div>
    <div class="summary-row"><span>Car rental (${days}d × ${fmtPrice(rate)})</span><span class="summary-amount">${fmtPrice(carTotal)}</span></div>
    ${addonLines}
    <div class="summary-row total"><span>Total</span><span>${fmtPrice(grand)}</span></div>
  `;
}

/* ═══════════════════════════════════════════════════════
   PAYMENT
   ═══════════════════════════════════════════════════════ */
function initiatePayment() {
  const name = document.getElementById('bk-name').value.trim();
  const phone = document.getElementById('bk-phone').value.trim();
  const email = document.getElementById('bk-email').value.trim();
  const idNum = document.getElementById('bk-id').value.trim();
  const tcOk = document.getElementById('tc-agree').checked;
  const pm = document.getElementById('pay-message');

  pm.style.display = 'none';

  if (!name || !phone || !email) {
    showPayMsg('error', '⚠️ Please fill in all required fields.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showPayMsg('error', '⚠️ Please enter a valid email address.');
    return;
  }
  if (!tcOk) {
    showPayMsg('error', '⚠️ Please agree to the Terms & Conditions to continue.');
    return;
  }

  bookingState.name = name;
  bookingState.phone = phone;
  bookingState.email = email;
  bookingState.idNum = idNum;

  // Amount in Ghana Pesewas (GHS × 100), always in GHS regardless of display currency
  const amountPesewas = Math.round(bookingState.total * 100);

  if (typeof PaystackPop === 'undefined') {
    showPayMsg('error', '⚠️ Payment service not loaded. Please check your internet connection and try again.');
    return;
  }

  const btn = document.getElementById('btn-pay');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Loading…';

  const handler = PaystackPop.setup({
    key:      CONFIG.paystackKey,
    email:    email,
    amount:   amountPesewas,
    currency: 'GHS',
    channels: ['mobile_money', 'card'],
    label:    `Gh Rentals — ${bookingState.car.name}`,
    metadata: {
      custom_fields: [
        { display_name: 'Customer Name',    variable_name: 'customer_name',    value: name    },
        { display_name: 'Phone',            variable_name: 'phone',            value: phone   },
        { display_name: 'Car',              variable_name: 'car',              value: bookingState.car.name },
        { display_name: 'Pickup Date',      variable_name: 'pickup',           value: bookingState.pickup   },
        { display_name: 'Return Date',      variable_name: 'return_date',      value: bookingState.returnDate },
        { display_name: 'Rental Type',      variable_name: 'rental_type',      value: bookingState.type     },
      ]
    },
    callback: function(response) {
      onPaymentSuccess(response);
    },
    onClose: function() {
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Pay Securely';
      showPayMsg('warn', '⚠️ Payment window closed. Tap "Pay Securely" to try again.');
    }
  });

  handler.openIframe();
}

function onPaymentSuccess(response) {
  const booking = {
    id: 'GHR-' + Date.now(),
    ref: response.reference,
    carId: bookingState.car.id,
    carName: bookingState.car.name,
    name: bookingState.name,
    phone: bookingState.phone,
    email: bookingState.email,
    pickup: bookingState.pickup,
    returnDate: bookingState.returnDate,
    days: bookingState.days,
    type: bookingState.type,
    location: bookingState.location,
    addons: bookingState.addons,
    total: bookingState.total,
    currency: CONFIG.currency,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  // Save booking
  try {
    const bookings = JSON.parse(localStorage.getItem('ghrentals_bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('ghrentals_bookings', JSON.stringify(bookings));
  } catch(e) {}

  closeModal('modal-booking');

  document.getElementById('success-message').textContent =
    `Thank you, ${bookingState.name}! Your booking for the ${bookingState.car.name} (${bookingState.pickup} → ${bookingState.returnDate}) is confirmed. We will contact you on ${bookingState.phone} shortly.`;
  document.getElementById('success-ref').textContent = 'Booking ID: ' + booking.id + ' | Payment Ref: ' + response.reference;

  openModal('modal-success');
  renderCars();
}

function showPayMsg(type, msg) {
  const el = document.getElementById('pay-message');
  el.style.display = 'block';
  const colors = { error: ['#FEE2E2','#EF4444'], warn: ['#FEF3C7','#D97706'], ok: ['#D1FAE5','#059669'] };
  const [bg, col] = colors[type] || colors.error;
  el.style.background = bg;
  el.style.color = col;
  el.style.border = `1px solid ${col}`;
  el.style.borderRadius = '10px';
  el.textContent = msg;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ═══════════════════════════════════════════════════════
   T&C MODAL
   ═══════════════════════════════════════════════════════ */
function showTC(type) {
  const data = TC[type] || TC.self;
  const content = document.getElementById('modal-tc-content');
  content.innerHTML = `
    <h2>${data.title}</h2>
    <div class="tc-section">
      ${data.sections.map(s => `
        <h3>${s.heading}</h3>
        <p>${s.body}</p>
      `).join('')}
    </div>
  `;
  openModal('modal-tc');
}

/* ═══════════════════════════════════════════════════════
   MODAL HELPERS
   ═══════════════════════════════════════════════════════ */
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('open');
  if (!document.querySelector('.modal-overlay.open')) {
    document.body.style.overflow = '';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}

/* ═══════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════ */
function toggleMobileNav() {
  document.getElementById('nav-links').classList.toggle('mobile-open');
}

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

/* ═══════════════════════════════════════════════════════
   FILTER TABS
   ═══════════════════════════════════════════════════════ */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeSearch = null;
    renderCars(btn.dataset.filter);
  });
});

/* ═══════════════════════════════════════════════════════
   CURRENCY SWITCHER
   ═══════════════════════════════════════════════════════ */
document.getElementById('currency-btn').addEventListener('click', (e) => {
  e.stopPropagation();
  const btn = document.getElementById('currency-btn');
  const dd = document.getElementById('currency-dropdown');
  const open = dd.classList.contains('open');
  dd.classList.toggle('open', !open);
  btn.classList.toggle('open', !open);
});

document.querySelectorAll('.currency-option').forEach(btn => {
  btn.addEventListener('click', () => {
    setCurrency(btn.dataset.currency);
    document.getElementById('currency-dropdown').classList.remove('open');
    document.getElementById('currency-btn').classList.remove('open');
  });
});

document.addEventListener('click', (e) => {
  if (!document.getElementById('currency-switcher').contains(e.target)) {
    document.getElementById('currency-dropdown').classList.remove('open');
    document.getElementById('currency-btn').classList.remove('open');
  }
});

/* ═══════════════════════════════════════════════════════
   BOOKING STEP 1 LIVE PRICE
   ═══════════════════════════════════════════════════════ */
document.getElementById('bk-pickup')?.addEventListener('change', updateStep1Price);
document.getElementById('bk-return')?.addEventListener('change', updateStep1Price);
document.querySelectorAll('input[name="rental-type"]').forEach(r => r.addEventListener('change', updateStep1Price));

/* ═══════════════════════════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════════════════════════ */
function observeReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
}

/* ═══════════════════════════════════════════════════════
   ESCAPE KEY
   ═══════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAllModals();
});

/* ═══════════════════════════════════════════════════════
   INITIALISE
   ═══════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Set today as min date for search
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('search-pickup').min = today;
  document.getElementById('search-return').min = today;

  renderCars();
  renderAddons();
  renderFAQ();
  observeReveal();
});
