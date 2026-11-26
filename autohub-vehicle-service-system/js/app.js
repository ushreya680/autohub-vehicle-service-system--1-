/* =========================================================
   AutoHub – Vehicle Service Management System
   Complete Client-Side State & Functional Modules (FR1 - FR13)
   ========================================================= */

const STORAGE_KEY = 'autohub_vsms_data_v1';

// Default Services Catalogue (FR5)
const DEFAULT_SERVICES = [
  {
    id: 'srv-1',
    name: 'Oil Change',
    icon: 'fa-oil-can',
    price: 75.00,
    duration: '45 Mins',
    description: 'Full synthetic engine oil replacement, OEM oil filter swap, and 21-point fluid level inspection.'
  },
  {
    id: 'srv-2',
    name: 'Engine Repair',
    icon: 'fa-gears',
    price: 350.00,
    duration: '4–6 Hours',
    description: 'Comprehensive OBD-II computer diagnostics, timing belt/gasket overhaul, and precision engine tuning.'
  },
  {
    id: 'srv-3',
    name: 'General Service',
    icon: 'fa-screwdriver-wrench',
    price: 160.00,
    duration: '2 Hours',
    description: 'Complete preventive maintenance covering air/cabin filters, spark plugs, battery health, and suspension check.'
  },
  {
    id: 'srv-4',
    name: 'Car Washing',
    icon: 'fa-soap',
    price: 40.00,
    duration: '40 Mins',
    description: 'Exterior snow-foam wash, underbody pressure rinse, interior vacuuming, and dashboard UV polish.'
  },
  {
    id: 'srv-5',
    name: 'Brake Repair',
    icon: 'fa-compact-disc',
    price: 195.00,
    duration: '1.5 Hours',
    description: 'Ceramic brake pad replacement, rotor resurfacing/inspection, caliper lubrication, and brake fluid bleed.'
  },
  {
    id: 'srv-6',
    name: 'Tyre Replacement',
    icon: 'fa-circle-dot',
    price: 240.00,
    duration: '1 Hour',
    description: 'High-performance tyre mounting, computerized 3D wheel balancing, valve stem replacement, and alignment check.'
  }
];

// Initial Seed Database
const SEED_DATA = {
  users: [
    {
      id: 'usr-admin',
      name: 'Marcus Vance',
      email: 'admin@autohub.com',
      phone: '+1 (555) 234-8890',
      password: '123',
      role: 'admin'
    },
    {
      id: 'usr-mech-1',
      name: 'David Miller',
      email: 'mechanic@autohub.com',
      phone: '+1 (555) 987-6543',
      password: '123',
      role: 'mechanic',
      specialty: 'Engine & Diagnostics'
    },
    {
      id: 'usr-mech-2',
      name: 'Elena Rostova',
      email: 'elena@autohub.com',
      phone: '+1 (555) 765-4321',
      password: '123',
      role: 'mechanic',
      specialty: 'Brakes & Suspension'
    },
    {
      id: 'usr-cust-1',
      name: 'Alex Morgan',
      email: 'customer@autohub.com',
      phone: '+1 (555) 456-7890',
      password: '123',
      role: 'customer'
    }
  ],
  vehicles: [
    {
      id: 'veh-1',
      customerId: 'usr-cust-1',
      number: 'KA-01-MJ-4821',
      brand: 'BMW',
      model: '330i M Sport',
      year: 2023
    },
    {
      id: 'veh-2',
      customerId: 'usr-cust-1',
      number: 'KA-05-AB-9012',
      brand: 'Toyota',
      model: 'Camry Hybrid',
      year: 2022
    }
  ],
  appointments: [
    {
      id: 'APT-1001',
      customerId: 'usr-cust-1',
      vehicleId: 'veh-1',
      serviceId: 'srv-3',
      date: '2026-11-24',
      time: '10:00 AM',
      notes: 'Check slight vibration at highway speeds.',
      bookingStatus: 'Confirmed', // Pending, Confirmed, Rejected, Cancelled
      serviceStatus: 'In Progress', // Pending, Confirmed, In Progress, Completed
      mechanicId: 'usr-mech-1',
      cost: 160.00,
      paymentStatus: 'Pending', // Pending, Paid
      invoiceNumber: 'INV-2026-1001',
      createdAt: '2026-11-20'
    },
    {
      id: 'APT-1002',
      customerId: 'usr-cust-1',
      vehicleId: 'veh-2',
      serviceId: 'srv-1',
      date: '2026-11-10',
      time: '02:00 PM',
      notes: 'Regular 10,000 km synthetic oil service.',
      bookingStatus: 'Confirmed',
      serviceStatus: 'Completed',
      mechanicId: 'usr-mech-2',
      cost: 75.00,
      paymentStatus: 'Paid',
      invoiceNumber: 'INV-2026-1002',
      createdAt: '2026-11-05'
    }
  ],
  feedbacks: [
    {
      id: 'FB-501',
      appointmentId: 'APT-1002',
      customerId: 'usr-cust-1',
      customerName: 'Alex Morgan',
      serviceName: 'Oil Change',
      rating: 5,
      comment: 'Super fast turnaround and transparent digital billing! Highly recommend AutoHub.',
      date: '2026-11-11'
    }
  ],
  currentUser: null
};

// State Manager
let state = loadState();
let activeTab = '';
let selectedRating = 5;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Corrupted state, resetting...', e);
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
  return JSON.parse(JSON.stringify(SEED_DATA));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  showToast('Demo database reset to initial state!', 'success');
  renderApp();
}

// ================= TOAST NOTIFICATIONS =================
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-info';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3400);
}

// ================= MODAL HELPERS =================
function openModal(id) {
  document.getElementById(id).classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

function toggleMobileNav() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('navAuth').classList.toggle('open');
}

// ================= AUTHENTICATION (FR1 & FR2) =================
function fillDemoLogin(email, password) {
  document.getElementById('loginEmail').value = email;
  document.getElementById('loginPassword').value = password;
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const phone = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPassword').value;

  if (state.users.some(u => u.email.toLowerCase() === email)) {
    showToast('An account with this email already exists.', 'error');
    return;
  }

  const newUser = {
    id: 'usr-' + Date.now(),
    name,
    email,
    phone,
    password,
    role: 'customer'
  };

  state.users.push(newUser);
  state.currentUser = newUser;
  saveState();

  e.target.reset();
  closeModal('registerModal');
  showToast(`Welcome to AutoHub, ${newUser.name}!`, 'success');
  enterDashboard();
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  const user = state.users.find(u => u.email.toLowerCase() === email && u.password === password);
  if (!user) {
    showToast('Invalid email or password. Try the demo accounts below!', 'error');
    return;
  }

  state.currentUser = user;
  saveState();
  e.target.reset();
  closeModal('loginModal');
  showToast(`Logged in as ${user.name} (${user.role.toUpperCase()})`, 'success');
  enterDashboard();
}

function logout() {
  state.currentUser = null;
  saveState();
  showToast('You have been logged out securely.', 'info');
  renderApp();
}

// ================= VIEW ROUTING =================
function showLandingPage() {
  document.getElementById('landingView').style.display = 'block';
  document.getElementById('dashboardView').classList.remove('active');
  updateNavbarAuth();
}

function enterDashboard() {
  if (!state.currentUser) {
    openModal('loginModal');
    return;
  }
  document.getElementById('landingView').style.display = 'none';
  document.getElementById('dashboardView').classList.add('active');
  updateNavbarAuth();

  if (state.currentUser.role === 'customer') {
    activeTab = 'cust-overview';
  } else if (state.currentUser.role === 'admin') {
    activeTab = 'admin-overview';
  } else if (state.currentUser.role === 'mechanic') {
    activeTab = 'mech-jobs';
  }
  renderDashboard();
}

function updateNavbarAuth() {
  const navAuth = document.getElementById('navAuth');
  if (state.currentUser) {
    navAuth.innerHTML = `
      <button class="btn btn-primary btn-sm" onclick="enterDashboard()">
        <i class="fa-solid fa-gauge-high"></i> Dashboard
      </button>
      <button class="btn btn-outline-white btn-sm" onclick="logout()">
        <i class="fa-solid fa-right-from-bracket"></i> Logout
      </button>
    `;
  } else {
    navAuth.innerHTML = `
      <button class="btn btn-outline-white btn-sm" onclick="openModal('loginModal')">Login</button>
      <button class="btn btn-primary btn-sm" onclick="openModal('registerModal')">Register</button>
    `;
  }
}

// ================= LANDING PAGE SERVICES (FR5) =================
function renderLandingServices() {
  const grid = document.getElementById('landingServicesGrid');
  if (!grid) return;
  grid.innerHTML = DEFAULT_SERVICES.map(srv => `
    <div class="service-card">
      <div>
        <div class="service-icon"><i class="fa-solid ${srv.icon}"></i></div>
        <h3>${srv.name}</h3>
        <p>${srv.description}</p>
      </div>
      <div>
        <div class="service-meta">
          <span class="service-price">$${srv.price.toFixed(2)}</span>
          <span class="service-duration"><i class="fa-regular fa-clock"></i> ${srv.duration}</span>
        </div>
        <button class="btn btn-outline" style="width:100%; margin-top:16px;" onclick="quickBookService('${srv.id}')">
          Book Service <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  `).join('');
}

function quickBookService(serviceId) {
  if (!state.currentUser) {
    showToast('Please login or register as a customer to book a service.', 'info');
    openModal('loginModal');
    return;
  }
  if (state.currentUser.role !== 'customer') {
    showToast('Switch to a Customer account to book services.', 'error');
    return;
  }
  enterDashboard();
  switchTab('cust-book');
  setTimeout(() => {
    const sel = document.getElementById('bookServiceSelect');
    if (sel) sel.value = serviceId;
  }, 50);
}

function handleContactForm(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Thank you! Our service advisor will contact you shortly.', 'success');
}

// ================= DASHBOARD NAVIGATION =================
function switchTab(tabId) {
  activeTab = tabId;
  renderDashboard();
}

function renderDashboard() {
  const user = state.currentUser;
  if (!user) return;

  // Sidebar User Card
  document.getElementById('sidebarUserName').textContent = user.name;
  document.getElementById('sidebarUserRole').textContent = user.role;
  document.getElementById('sidebarAvatar').textContent = user.name.charAt(0).toUpperCase();

  // Build Sidebar Navigation based on Role
  const menu = document.getElementById('sidebarMenu');
  let items = [];

  if (user.role === 'customer') {
    items = [
      { id: 'cust-overview', icon: 'fa-chart-pie', label: 'Dashboard Overview' },
      { id: 'cust-profile', icon: 'fa-user-gear', label: 'My Profile' },
      { id: 'cust-vehicles', icon: 'fa-car', label: 'My Vehicles' },
      { id: 'cust-book', icon: 'fa-calendar-plus', label: 'Book a Service' },
      { id: 'cust-appointments', icon: 'fa-calendar-check', label: 'My Appointments' },
      { id: 'cust-track', icon: 'fa-location-crosshairs', label: 'Track Service' },
      { id: 'cust-history', icon: 'fa-clock-rotate-left', label: 'Service History' },
      { id: 'cust-payments', icon: 'fa-file-invoice-dollar', label: 'Payments & Invoices' },
      { id: 'cust-feedback', icon: 'fa-star', label: 'Feedback & Ratings' }
    ];
  } else if (user.role === 'admin') {
    items = [
      { id: 'admin-overview', icon: 'fa-gauge', label: 'Operations Overview' },
      { id: 'admin-bookings', icon: 'fa-clipboard-check', label: 'Manage Bookings & Mechanics' },
      { id: 'admin-billing', icon: 'fa-file-invoice', label: 'Billing & Payments' },
      { id: 'admin-feedback', icon: 'fa-comments', label: 'Customer Feedback' },
      { id: 'admin-reports', icon: 'fa-chart-column', label: 'Service & Revenue Reports' }
    ];
  } else if (user.role === 'mechanic') {
    items = [
      { id: 'mech-jobs', icon: 'fa-wrench', label: 'Assigned Service Jobs' },
      { id: 'mech-profile', icon: 'fa-id-badge', label: 'My Profile' }
    ];
  }

  menu.innerHTML = items.map(item => `
    <button class="sidebar-item ${activeTab === item.id ? 'active' : ''}" onclick="switchTab('${item.id}')">
      <i class="fa-solid ${item.icon}"></i>
      <span>${item.label}</span>
    </button>
  `).join('');

  // Render Main Content Area
  const main = document.getElementById('dashboardContent');
  if (user.role === 'customer') renderCustomerTab(main);
  else if (user.role === 'admin') renderAdminTab(main);
  else if (user.role === 'mechanic') renderMechanicTab(main);
}

// ================= HELPER LOOKUPS =================
function getVehicle(id) {
  return state.vehicles.find(v => v.id === id) || { number: 'Unknown', brand: 'Vehicle', model: '', year: '' };
}
function getService(id) {
  return DEFAULT_SERVICES.find(s => s.id === id) || { name: 'Service', price: 0 };
}
function getUser(id) {
  return state.users.find(u => u.id === id) || null;
}

function statusBadge(status) {
  const map = {
    'Pending': 'badge-pending',
    'Confirmed': 'badge-confirmed',
    'In Progress': 'badge-progress',
    'Completed': 'badge-completed',
    'Paid': 'badge-paid',
    'Rejected': 'badge-rejected',
    'Cancelled': 'badge-cancelled'
  };
  return `<span class="badge ${map[status] || 'badge-pending'}">${status}</span>`;
}

// =========================================================
// CUSTOMER DASHBOARD TABS (FR3 - FR13)
// =========================================================
function renderCustomerTab(container) {
  const user = state.currentUser;
  const myVehicles = state.vehicles.filter(v => v.customerId === user.id);
  const myApts = state.appointments.filter(a => a.customerId === user.id);

  // 1. OVERVIEW
  if (activeTab === 'cust-overview') {
    const activeCount = myApts.filter(a => a.serviceStatus !== 'Completed' && a.bookingStatus !== 'Cancelled' && a.bookingStatus !== 'Rejected').length;
    const completedCount = myApts.filter(a => a.serviceStatus === 'Completed').length;
    const pendingPay = myApts.filter(a => a.paymentStatus === 'Pending' && a.bookingStatus !== 'Cancelled' && a.bookingStatus !== 'Rejected')
                             .reduce((sum, a) => sum + a.cost, 0);

    container.innerHTML = `
      <div class="dash-topbar">
        <div>
          <h2>Welcome back, ${user.name}!</h2>
          <p style="color:var(--text-muted)">Manage your vehicles, appointments, and real-time service tracking.</p>
        </div>
        <button class="btn btn-primary" onclick="switchTab('cust-book')">
          <i class="fa-solid fa-plus"></i> Book New Service
        </button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-info"><p>Registered Vehicles</p><h3>${myVehicles.length}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-car"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Active Services</p><h3>${activeCount}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-screwdriver-wrench"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Completed Services</p><h3>${completedCount}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-circle-check"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Pending Balance</p><h3>$${pendingPay.toFixed(2)}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-wallet"></i></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-header">
          <h3>Recent Appointments</h3>
          <button class="btn btn-outline btn-sm" onclick="switchTab('cust-appointments')">View All</button>
        </div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Date & Time</th>
                <th>Booking</th>
                <th>Progress</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              ${myApts.length ? myApts.slice().reverse().map(a => {
                const v = getVehicle(a.vehicleId);
                const s = getService(a.serviceId);
                return `
                  <tr>
                    <td><strong>${a.id}</strong></td>
                    <td>${v.brand} ${v.model} <br><small style="color:var(--text-muted)">${v.number}</small></td>
                    <td>${s.name}</td>
                    <td>${a.date} • ${a.time}</td>
                    <td>${statusBadge(a.bookingStatus)}</td>
                    <td>${statusBadge(a.serviceStatus)}</td>
                    <td>${statusBadge(a.paymentStatus)}</td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="7" style="text-align:center;">No appointments found. Book your first service today!</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // 2. MY PROFILE (FR3)
  else if (activeTab === 'cust-profile') {
    container.innerHTML = `
      <div class="dash-topbar"><h2>My Profile</h2></div>
      <div class="panel-card" style="max-width:640px;">
        <div class="panel-header"><h3>Personal & Contact Information</h3></div>
        <form onsubmit="updateProfile(event)">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="profName" class="form-control" value="${user.name}" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Email Address</label>
              <input type="email" id="profEmail" class="form-control" value="${user.email}" required>
            </div>
            <div class="form-group">
              <label>Phone Number</label>
              <input type="text" id="profPhone" class="form-control" value="${user.phone}" required>
            </div>
          </div>
          <div class="form-group">
            <label>Update Password</label>
            <input type="password" id="profPassword" class="form-control" value="${user.password}" required>
          </div>
          <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> Save Changes</button>
        </form>
      </div>
    `;
  }

  // 3. MY VEHICLES (FR4)
  else if (activeTab === 'cust-vehicles') {
    container.innerHTML = `
      <div class="dash-topbar">
        <h2>My Vehicles</h2>
        <button class="btn btn-primary" onclick="openVehicleModal()"><i class="fa-solid fa-plus"></i> Add Vehicle</button>
      </div>
      <div class="vehicle-grid">
        ${myVehicles.length ? myVehicles.map(v => `
          <div class="vehicle-card">
            <div style="display:flex; justify-content:space-between; align-items:start;">
              <span class="vehicle-plate">${v.number}</span>
              <span style="font-weight:700; color:var(--primary-blue);">${v.year}</span>
            </div>
            <h3 style="margin:6px 0 4px;">${v.brand} ${v.model}</h3>
            <p style="color:var(--text-muted); font-size:0.88rem; margin-bottom:16px;">Registered Owner: ${user.name}</p>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-outline btn-sm" onclick="openVehicleModal('${v.id}')"><i class="fa-solid fa-pen"></i> Edit</button>
              <button class="btn btn-danger btn-sm" onclick="deleteVehicle('${v.id}')"><i class="fa-solid fa-trash"></i> Delete</button>
            </div>
          </div>
        `).join('') : `<div class="panel-card"><p>No vehicles added yet. Click "Add Vehicle" to register your car.</p></div>`}
      </div>
    `;
  }

  // 4. BOOK A SERVICE (FR5 & FR6)
  else if (activeTab === 'cust-book') {
    const today = new Date().toISOString().split('T')[0];
    container.innerHTML = `
      <div class="dash-topbar"><h2>Book a Vehicle Service</h2></div>
      <div class="panel-card" style="max-width:720px;">
        ${myVehicles.length === 0 ? `
          <p style="margin-bottom:14px;">You need to add at least one vehicle before booking a service.</p>
          <button class="btn btn-primary" onclick="switchTab('cust-vehicles')">Add Vehicle Now</button>
        ` : `
          <form onsubmit="submitBooking(event)">
            <div class="form-row">
              <div class="form-group">
                <label>Select Vehicle</label>
                <select id="bookVehicleSelect" class="form-control" required>
                  ${myVehicles.map(v => `<option value="${v.id}">${v.brand} ${v.model} (${v.number})</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>Select Service Type</label>
                <select id="bookServiceSelect" class="form-control" required>
                  ${DEFAULT_SERVICES.map(s => `<option value="${s.id}">${s.name} — $${s.price.toFixed(2)} (${s.duration})</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Preferred Date</label>
                <input type="date" id="bookDate" class="form-control" min="${today}" value="${today}" required>
              </div>
              <div class="form-group">
                <label>Preferred Time Slot</label>
                <select id="bookTime" class="form-control" required>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Additional Notes / Symptoms (Optional)</label>
              <textarea id="bookNotes" class="form-control" rows="3" placeholder="Describe any specific issue, noise, or instruction..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-calendar-check"></i> Confirm Service Booking</button>
          </form>
        `}
      </div>
    `;
  }

  // 5. MY APPOINTMENTS (FR7 & FR9)
  else if (activeTab === 'cust-appointments') {
    container.innerHTML = `
      <div class="dash-topbar">
        <h2>My Appointments</h2>
        <button class="btn btn-primary btn-sm" onclick="switchTab('cust-book')"><i class="fa-solid fa-plus"></i> New Booking</button>
      </div>
      <div class="panel-card">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Date & Time</th>
                <th>Assigned Mechanic</th>
                <th>Confirmation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${myApts.length ? myApts.slice().reverse().map(a => {
                const v = getVehicle(a.vehicleId);
                const s = getService(a.serviceId);
                const mech = a.mechanicId ? getUser(a.mechanicId) : null;
                const canModify = a.serviceStatus !== 'Completed' && a.bookingStatus !== 'Cancelled' && a.bookingStatus !== 'Rejected';
                return `
                  <tr>
                    <td><strong>${a.id}</strong></td>
                    <td>${v.brand} ${v.model}<br><small>${v.number}</small></td>
                    <td>${s.name} ($${a.cost.toFixed(2)})</td>
                    <td>${a.date}<br><small>${a.time}</small></td>
                    <td>${mech ? `<i class="fa-solid fa-user-gear text-blue"></i> ${mech.name}` : '<span style="color:var(--text-muted)">Not Assigned Yet</span>'}</td>
                    <td>${statusBadge(a.bookingStatus)}</td>
                    <td>
                      ${canModify ? `
                        <button class="btn btn-outline btn-sm" onclick="openRescheduleModal('${a.id}')">Reschedule</button>
                        <button class="btn btn-danger btn-sm" onclick="cancelAppointment('${a.id}')">Cancel</button>
                      ` : '<span style="color:var(--text-muted); font-size:0.82rem;">Locked</span>'}
                    </td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="7" style="text-align:center;">No appointments booked yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // 6. TRACK SERVICE PROGRESS (FR10)
  else if (activeTab === 'cust-track') {
    const trackable = myApts.filter(a => a.bookingStatus !== 'Cancelled' && a.bookingStatus !== 'Rejected');
    const stages = ['Pending', 'Confirmed', 'In Progress', 'Completed'];

    container.innerHTML = `
      <div class="dash-topbar"><h2>Live Service Status Tracking</h2></div>
      <div class="panel-card">
        ${trackable.length ? trackable.slice().reverse().map(a => {
          const v = getVehicle(a.vehicleId);
          const s = getService(a.serviceId);
          const mech = a.mechanicId ? getUser(a.mechanicId) : null;
          const currentIdx = stages.indexOf(a.serviceStatus);
          return `
            <div class="tracker-card">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                <div>
                  <span class="vehicle-plate">${v.number}</span>
                  <h3 style="display:inline-block; margin-left:10px;">${v.brand} ${v.model} — ${s.name}</h3>
                  <p style="color:var(--text-muted); font-size:0.88rem;">
                    Booking ID: <strong>${a.id}</strong> • Scheduled: ${a.date} at ${a.time} •
                    Mechanic: <strong>${mech ? mech.name : 'Awaiting Assignment'}</strong>
                  </p>
                </div>
                <div>${statusBadge(a.serviceStatus)}</div>
              </div>
              <div class="stepper">
                ${stages.map((st, idx) => `
                  <div class="step-item ${idx < currentIdx ? 'done' : idx === currentIdx ? 'current' : ''}">
                    <div class="step-circle">${idx < currentIdx ? '<i class="fa-solid fa-check"></i>' : idx + 1}</div>
                    <div class="step-label">${st}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('') : `<p>No active services to track.</p>`}
      </div>
    `;
  }

  // 7. SERVICE HISTORY (FR11)
  else if (activeTab === 'cust-history') {
    const completed = myApts.filter(a => a.serviceStatus === 'Completed');
    container.innerHTML = `
      <div class="dash-topbar"><h2>Completed Service History</h2></div>
      <div class="panel-card">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Service Date</th>
                <th>Booking ID</th>
                <th>Vehicle</th>
                <th>Service Type</th>
                <th>Mechanic</th>
                <th>Total Cost</th>
                <th>Invoice</th>
              </tr>
            </thead>
            <tbody>
              ${completed.length ? completed.map(a => {
                const v = getVehicle(a.vehicleId);
                const s = getService(a.serviceId);
                const mech = a.mechanicId ? getUser(a.mechanicId) : { name: 'AutoHub Team' };
                return `
                  <tr>
                    <td>${a.date}</td>
                    <td><strong>${a.id}</strong></td>
                    <td>${v.brand} ${v.model} (${v.number})</td>
                    <td>${s.name}</td>
                    <td>${mech.name}</td>
                    <td><strong>$${a.cost.toFixed(2)}</strong></td>
                    <td><button class="btn btn-outline btn-sm" onclick="viewInvoice('${a.id}')"><i class="fa-solid fa-receipt"></i> View</button></td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="7" style="text-align:center;">No completed service records yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // 8. PAYMENTS & INVOICES (FR12)
  else if (activeTab === 'cust-payments') {
    const billable = myApts.filter(a => a.bookingStatus !== 'Cancelled' && a.bookingStatus !== 'Rejected');
    container.innerHTML = `
      <div class="dash-topbar"><h2>Payments & Invoices</h2></div>
      <div class="panel-card">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Booking ID</th>
                <th>Vehicle & Service</th>
                <th>Amount</th>
                <th>Payment Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${billable.length ? billable.slice().reverse().map(a => {
                const v = getVehicle(a.vehicleId);
                const s = getService(a.serviceId);
                return `
                  <tr>
                    <td><strong>${a.invoiceNumber}</strong></td>
                    <td>${a.id}</td>
                    <td>${v.brand} ${v.model} — ${s.name}</td>
                    <td><strong>$${a.cost.toFixed(2)}</strong></td>
                    <td>${statusBadge(a.paymentStatus)}</td>
                    <td>
                      <button class="btn btn-outline btn-sm" onclick="viewInvoice('${a.id}')"><i class="fa-solid fa-file-invoice"></i> Invoice</button>
                      ${a.paymentStatus === 'Pending' ? `
                        <button class="btn btn-success btn-sm" onclick="payNow('${a.id}')"><i class="fa-solid fa-credit-card"></i> Pay Now</button>
                      ` : ''}
                    </td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="6" style="text-align:center;">No invoices available.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // 9. FEEDBACK & RATINGS (FR13)
  else if (activeTab === 'cust-feedback') {
    const completed = myApts.filter(a => a.serviceStatus === 'Completed');
    const myFeedbacks = state.feedbacks.filter(f => f.customerId === user.id);

    container.innerHTML = `
      <div class="dash-topbar"><h2>Service Feedback & Ratings</h2></div>
      <div class="form-row">
        <div class="panel-card">
          <div class="panel-header"><h3>Submit Service Review</h3></div>
          ${completed.length ? `
            <form onsubmit="submitFeedback(event)">
              <div class="form-group">
                <label>Select Completed Service</label>
                <select id="fbAppointmentId" class="form-control" required>
                  ${completed.map(a => {
                    const v = getVehicle(a.vehicleId);
                    const s = getService(a.serviceId);
                    return `<option value="${a.id}">${a.id} — ${s.name} (${v.number})</option>`;
                  }).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>Rating (1 to 5 Stars)</label>
                <div class="star-rating" id="starContainer">
                  ${[1,2,3,4,5].map(n => `<i class="fa-solid fa-star ${n <= selectedRating ? 'active' : ''}" onclick="setRating(${n})"></i>`).join('')}
                </div>
              </div>
              <div class="form-group">
                <label>Your Comments</label>
                <textarea id="fbComment" class="form-control" rows="3" placeholder="Tell us about your service experience..." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> Submit Feedback</button>
            </form>
          ` : `<p style="color:var(--text-muted);">Complete a service appointment first to leave feedback.</p>`}
        </div>

        <div class="panel-card">
          <div class="panel-header"><h3>My Submitted Reviews</h3></div>
          ${myFeedbacks.length ? myFeedbacks.slice().reverse().map(f => `
            <div style="border-bottom:1px solid var(--border-color); padding-bottom:14px; margin-bottom:14px;">
              <div style="display:flex; justify-content:space-between;">
                <strong>${f.serviceName} (${f.appointmentId})</strong>
                <span style="color:#f59e0b;">${'★'.repeat(f.rating)}${'☆'.repeat(5 - f.rating)}</span>
              </div>
              <p style="font-size:0.9rem; color:var(--text-muted); margin-top:4px;">"${f.comment}"</p>
              <small style="color:#94a3b8;">Submitted on ${f.date}</small>
            </div>
          `).join('') : `<p style="color:var(--text-muted);">You haven't submitted any reviews yet.</p>`}
        </div>
      </div>
    `;
  }
}

// =========================================================
// ADMIN DASHBOARD TABS (FR8, FR9, FR12, FR13)
// =========================================================
function renderAdminTab(container) {
  const totalBookings = state.appointments.length;
  const completedServices = state.appointments.filter(a => a.serviceStatus === 'Completed').length;
  const totalRevenue = state.appointments.filter(a => a.paymentStatus === 'Paid').reduce((s, a) => s + a.cost, 0);
  const mechanics = state.users.filter(u => u.role === 'mechanic');

  if (activeTab === 'admin-overview') {
    container.innerHTML = `
      <div class="dash-topbar">
        <div>
          <h2>Admin Service Operations</h2>
          <p style="color:var(--text-muted)">Monitor bookings, assign mechanics, manage billing, and review analytics.</p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="resetDemoData()"><i class="fa-solid fa-rotate"></i> Reset Demo Data</button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-info"><p>Total Bookings</p><h3>${totalBookings}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-calendar-check"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Completed Services</p><h3>${completedServices}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-check-double"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Collected Revenue</p><h3>$${totalRevenue.toFixed(2)}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-dollar-sign"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Active Mechanics</p><h3>${mechanics.length}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-users-gear"></i></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-header">
          <h3>Latest Service Requests</h3>
          <button class="btn btn-primary btn-sm" onclick="switchTab('admin-bookings')">Manage All Bookings</button>
        </div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Status</th>
                <th>Mechanic</th>
              </tr>
            </thead>
            <tbody>
              ${state.appointments.slice().reverse().map(a => {
                const c = getUser(a.customerId) || { name: 'Customer' };
                const v = getVehicle(a.vehicleId);
                const s = getService(a.serviceId);
                const m = a.mechanicId ? getUser(a.mechanicId) : null;
                return `
                  <tr>
                    <td><strong>${a.id}</strong></td>
                    <td>${c.name}</td>
                    <td>${v.brand} ${v.model} (${v.number})</td>
                    <td>${s.name}</td>
                    <td>${statusBadge(a.bookingStatus)} / ${statusBadge(a.serviceStatus)}</td>
                    <td>${m ? m.name : '<span style="color:var(--warning)">Unassigned</span>'}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ADMIN BOOKING CONFIRMATION & MECHANIC ASSIGNMENT (FR8 & FR9)
  else if (activeTab === 'admin-bookings') {
    container.innerHTML = `
      <div class="dash-topbar"><h2>Manage Bookings & Mechanic Assignment</h2></div>
      <div class="panel-card">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>ID & Date</th>
                <th>Customer & Vehicle</th>
                <th>Service</th>
                <th>Booking Approval (FR8)</th>
                <th>Assign Mechanic (FR9)</th>
                <th>Service Stage</th>
              </tr>
            </thead>
            <tbody>
              ${state.appointments.slice().reverse().map(a => {
                const c = getUser(a.customerId) || { name: 'Customer' };
                const v = getVehicle(a.vehicleId);
                const s = getService(a.serviceId);
                return `
                  <tr>
                    <td><strong>${a.id}</strong><br><small>${a.date} • ${a.time}</small></td>
                    <td>${c.name}<br><small>${v.brand} ${v.model} (${v.number})</small></td>
                    <td>${s.name}<br><small>$${a.cost.toFixed(2)}</small></td>
                    <td>
                      ${a.bookingStatus === 'Pending' ? `
                        <button class="btn btn-success btn-sm" onclick="adminBookingDecision('${a.id}', 'Confirmed')">Accept</button>
                        <button class="btn btn-danger btn-sm" onclick="adminBookingDecision('${a.id}', 'Rejected')">Reject</button>
                      ` : statusBadge(a.bookingStatus)}
                    </td>
                    <td>
                      <select class="form-control" style="min-width:155px; padding:6px;" onchange="assignMechanic('${a.id}', this.value)" ${a.bookingStatus === 'Rejected' || a.bookingStatus === 'Cancelled' ? 'disabled' : ''}>
                        <option value="">-- Select Mechanic --</option>
                        ${mechanics.map(m => `<option value="${m.id}" ${a.mechanicId === m.id ? 'selected' : ''}>${m.name} (${m.specialty})</option>`).join('')}
                      </select>
                    </td>
                    <td>
                      <select class="form-control" style="min-width:135px; padding:6px;" onchange="updateServiceStage('${a.id}', this.value)" ${a.bookingStatus !== 'Confirmed' ? 'disabled' : ''}>
                        ${['Pending', 'Confirmed', 'In Progress', 'Completed'].map(st => `<option value="${st}" ${a.serviceStatus === st ? 'selected' : ''}>${st}</option>`).join('')}
                      </select>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ADMIN BILLING & PAYMENTS (FR12)
  else if (activeTab === 'admin-billing') {
    container.innerHTML = `
      <div class="dash-topbar"><h2>Billing & Payment Management</h2></div>
      <div class="panel-card">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Customer</th>
                <th>Service</th>
                <th>Charges</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${state.appointments.filter(a => a.bookingStatus !== 'Rejected' && a.bookingStatus !== 'Cancelled').slice().reverse().map(a => {
                const c = getUser(a.customerId) || { name: 'Customer' };
                const s = getService(a.serviceId);
                return `
                  <tr>
                    <td><strong>${a.invoiceNumber}</strong></td>
                    <td>${c.name}</td>
                    <td>${s.name} (${a.id})</td>
                    <td><strong>$${a.cost.toFixed(2)}</strong></td>
                    <td>${statusBadge(a.paymentStatus)}</td>
                    <td>
                      <button class="btn btn-outline btn-sm" onclick="viewInvoice('${a.id}')">View Invoice</button>
                      ${a.paymentStatus === 'Pending' ? `<button class="btn btn-success btn-sm" onclick="payNow('${a.id}')">Mark Paid</button>` : ''}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ADMIN FEEDBACK VIEW (FR13)
  else if (activeTab === 'admin-feedback') {
    container.innerHTML = `
      <div class="dash-topbar"><h2>Customer Feedback & Ratings</h2></div>
      <div class="panel-card">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Customer</th>
                <th>Booking & Service</th>
                <th>Rating</th>
                <th>Feedback Comment</th>
              </tr>
            </thead>
            <tbody>
              ${state.feedbacks.length ? state.feedbacks.slice().reverse().map(f => `
                <tr>
                  <td>${f.date}</td>
                  <td><strong>${f.customerName}</strong></td>
                  <td>${f.appointmentId} — ${f.serviceName}</td>
                  <td style="color:#f59e0b; font-size:1.05rem;">${'★'.repeat(f.rating)}${'☆'.repeat(5 - f.rating)}</td>
                  <td>${f.comment}</td>
                </tr>
              `).join('') : `<tr><td colspan="5" style="text-align:center;">No customer feedback recorded yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ADMIN REPORTS (FR13)
  else if (activeTab === 'admin-reports') {
    const pendingPayments = state.appointments.filter(a => a.paymentStatus === 'Pending' && a.bookingStatus !== 'Rejected' && a.bookingStatus !== 'Cancelled')
                                              .reduce((s, a) => s + a.cost, 0);
    const avgRating = state.feedbacks.length
      ? (state.feedbacks.reduce((s, f) => s + f.rating, 0) / state.feedbacks.length).toFixed(1)
      : 'N/A';

    // Service Breakdown
    const serviceStats = DEFAULT_SERVICES.map(srv => {
      const list = state.appointments.filter(a => a.serviceId === srv.id && a.bookingStatus !== 'Rejected' && a.bookingStatus !== 'Cancelled');
      const rev = list.filter(a => a.paymentStatus === 'Paid').reduce((s, a) => s + a.cost, 0);
      return { name: srv.name, count: list.length, revenue: rev };
    });

    container.innerHTML = `
      <div class="dash-topbar">
        <h2>Service Operations & Financial Report</h2>
        <button class="btn btn-primary btn-sm" onclick="window.print()"><i class="fa-solid fa-print"></i> Print / Export Report</button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-info"><p>Total Bookings</p><h3>${totalBookings}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-layer-group"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Completed Jobs</p><h3>${completedServices}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-flag-checkered"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Paid Revenue</p><h3>$${totalRevenue.toFixed(2)}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-sack-dollar"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Pending Receivables</p><h3>$${pendingPayments.toFixed(2)}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-hourglass-half"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Avg Satisfaction</p><h3>${avgRating} / 5</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-star"></i></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-header"><h3>Performance Breakdown by Service Category</h3></div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Service Type</th>
                <th>Total Bookings</th>
                <th>Collected Revenue</th>
              </tr>
            </thead>
            <tbody>
              ${serviceStats.map(st => `
                <tr>
                  <td><strong>${st.name}</strong></td>
                  <td>${st.count}</td>
                  <td>$${st.revenue.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
}

// =========================================================
// MECHANIC DASHBOARD TABS (FR9 & FR10)
// =========================================================
function renderMechanicTab(container) {
  const user = state.currentUser;
  const assignedJobs = state.appointments.filter(a => a.mechanicId === user.id && a.bookingStatus !== 'Cancelled' && a.bookingStatus !== 'Rejected');

  if (activeTab === 'mech-jobs') {
    container.innerHTML = `
      <div class="dash-topbar">
        <div>
          <h2>Mechanic Workshop Bay — ${user.name}</h2>
          <p style="color:var(--text-muted)">Update live repair progress for vehicles assigned to you.</p>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-info"><p>Assigned Vehicles</p><h3>${assignedJobs.length}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-car-side"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>In Progress</p><h3>${assignedJobs.filter(j => j.serviceStatus === 'In Progress').length}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-gears"></i></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-info"><p>Completed Jobs</p><h3>${assignedJobs.filter(j => j.serviceStatus === 'Completed').length}</h3></div>
          <div class="kpi-icon"><i class="fa-solid fa-circle-check"></i></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-header"><h3>Assigned Service Queue</h3></div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Vehicle Details</th>
                <th>Customer</th>
                <th>Requested Service</th>
                <th>Notes</th>
                <th>Current Status</th>
                <th>Update Progress</th>
              </tr>
            </thead>
            <tbody>
              ${assignedJobs.length ? assignedJobs.slice().reverse().map(a => {
                const v = getVehicle(a.vehicleId);
                const c = getUser(a.customerId) || { name: 'Customer' };
                const s = getService(a.serviceId);
                return `
                  <tr>
                    <td><strong>${a.id}</strong><br><small>${a.date}</small></td>
                    <td><strong>${v.brand} ${v.model}</strong> (${v.year})<br><span class="vehicle-plate" style="font-size:0.75rem; padding:2px 6px;">${v.number}</span></td>
                    <td>${c.name}<br><small>${c.phone || ''}</small></td>
                    <td>${s.name}</td>
                    <td><small>${a.notes || 'Standard inspection'}</small></td>
                    <td>${statusBadge(a.serviceStatus)}</td>
                    <td>
                      <select class="form-control" style="padding:6px;" onchange="updateServiceStage('${a.id}', this.value)">
                        ${['Confirmed', 'In Progress', 'Completed'].map(st => `<option value="${st}" ${a.serviceStatus === st ? 'selected' : ''}>${st}</option>`).join('')}
                      </select>
                    </td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="7" style="text-align:center;">No vehicles assigned to you yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeTab === 'mech-profile') {
    container.innerHTML = `
      <div class="dash-topbar"><h2>Mechanic Profile</h2></div>
      <div class="panel-card" style="max-width:600px;">
        <form onsubmit="updateProfile(event)">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="profName" class="form-control" value="${user.name}" required>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" id="profEmail" class="form-control" value="${user.email}" required>
          </div>
          <div class="form-group">
            <label>Phone</label>
            <input type="text" id="profPhone" class="form-control" value="${user.phone}" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" id="profPassword" class="form-control" value="${user.password}" required>
          </div>
          <button type="submit" class="btn btn-primary">Save Profile</button>
        </form>
      </div>
    `;
  }
}

// =========================================================
// ACTION HANDLERS (FR3 - FR13)
// =========================================================

// FR3: Update Profile
function updateProfile(e) {
  e.preventDefault();
  const user = state.users.find(u => u.id === state.currentUser.id);
  user.name = document.getElementById('profName').value.trim();
  user.email = document.getElementById('profEmail').value.trim();
  user.phone = document.getElementById('profPhone').value.trim();
  user.password = document.getElementById('profPassword').value;
  state.currentUser = user;
  saveState();
  showToast('Profile updated successfully!', 'success');
  renderDashboard();
}

// FR4: Vehicle CRUD
function openVehicleModal(vehicleId = null) {
  const form = document.getElementById('vehicleForm');
  form.reset();
  document.getElementById('editVehicleId').value = vehicleId || '';
  document.getElementById('vehicleModalTitle').textContent = vehicleId ? 'Edit Vehicle Details' : 'Register New Vehicle';

  if (vehicleId) {
    const v = state.vehicles.find(item => item.id === vehicleId);
    if (v) {
      document.getElementById('vehNumber').value = v.number;
      document.getElementById('vehBrand').value = v.brand;
      document.getElementById('vehModel').value = v.model;
      document.getElementById('vehYear').value = v.year;
    }
  }
  openModal('vehicleModal');
}

function saveVehicle(e) {
  e.preventDefault();
  const editId = document.getElementById('editVehicleId').value;
  const number = document.getElementById('vehNumber').value.trim().toUpperCase();
  const brand = document.getElementById('vehBrand').value.trim();
  const model = document.getElementById('vehModel').value.trim();
  const year = parseInt(document.getElementById('vehYear').value, 10);

  if (editId) {
    const idx = state.vehicles.findIndex(v => v.id === editId);
    if (idx !== -1) {
      state.vehicles[idx] = { ...state.vehicles[idx], number, brand, model, year };
      showToast('Vehicle details updated!', 'success');
    }
  } else {
    state.vehicles.push({
      id: 'veh-' + Date.now(),
      customerId: state.currentUser.id,
      number,
      brand,
      model,
      year
    });
    showToast('New vehicle added to your garage!', 'success');
  }

  saveState();
  closeModal('vehicleModal');
  renderDashboard();
}

function deleteVehicle(vehicleId) {
  state.vehicles = state.vehicles.filter(v => v.id !== vehicleId);
  saveState();
  showToast('Vehicle removed.', 'info');
  renderDashboard();
}

// FR6: Submit Booking
function submitBooking(e) {
  e.preventDefault();
  const vehicleId = document.getElementById('bookVehicleSelect').value;
  const serviceId = document.getElementById('bookServiceSelect').value;
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;
  const notes = document.getElementById('bookNotes').value.trim();
  const srv = getService(serviceId);

  const num = Math.floor(1000 + Math.random() * 9000);
  const newApt = {
    id: 'APT-' + num,
    customerId: state.currentUser.id,
    vehicleId,
    serviceId,
    date,
    time,
    notes,
    bookingStatus: 'Pending',
    serviceStatus: 'Pending',
    mechanicId: null,
    cost: srv.price,
    paymentStatus: 'Pending',
    invoiceNumber: 'INV-2026-' + num,
    createdAt: new Date().toISOString().split('T')[0]
  };

  state.appointments.push(newApt);
  saveState();
  showToast(`Service booked! Booking ID: ${newApt.id}`, 'success');
  switchTab('cust-appointments');
}

// FR7: Reschedule & Cancel Appointment
function openRescheduleModal(aptId) {
  const apt = state.appointments.find(a => a.id === aptId);
  if (!apt) return;
  document.getElementById('rescheduleAptId').value = apt.id;
  document.getElementById('rescheduleDate').value = apt.date;
  document.getElementById('rescheduleTime').value = apt.time;
  openModal('rescheduleModal');
}

function saveReschedule(e) {
  e.preventDefault();
  const id = document.getElementById('rescheduleAptId').value;
  const apt = state.appointments.find(a => a.id === id);
  if (apt) {
    apt.date = document.getElementById('rescheduleDate').value;
    apt.time = document.getElementById('rescheduleTime').value;
    saveState();
    showToast(`Appointment ${id} rescheduled!`, 'success');
  }
  closeModal('rescheduleModal');
  renderDashboard();
}

function cancelAppointment(aptId) {
  const apt = state.appointments.find(a => a.id === aptId);
  if (apt) {
    apt.bookingStatus = 'Cancelled';
    apt.serviceStatus = 'Cancelled';
    saveState();
    showToast(`Appointment ${aptId} has been cancelled.`, 'info');
    renderDashboard();
  }
}

// FR8 & FR9: Admin Booking Approval & Mechanic Assignment
function adminBookingDecision(aptId, decision) {
  const apt = state.appointments.find(a => a.id === aptId);
  if (!apt) return;
  apt.bookingStatus = decision;
  apt.serviceStatus = decision === 'Confirmed' ? 'Confirmed' : 'Rejected';
  saveState();
  showToast(`Booking ${aptId} marked as ${decision}.`, decision === 'Confirmed' ? 'success' : 'error');
  renderDashboard();
}

function assignMechanic(aptId, mechanicId) {
  const apt = state.appointments.find(a => a.id === aptId);
  if (!apt) return;
  apt.mechanicId = mechanicId || null;
  if (mechanicId && apt.bookingStatus === 'Pending') {
    apt.bookingStatus = 'Confirmed';
    apt.serviceStatus = 'Confirmed';
  }
  saveState();
  showToast('Mechanic assignment updated!', 'success');
  renderDashboard();
}

// FR10: Service Stage Progress Update
function updateServiceStage(aptId, stage) {
  const apt = state.appointments.find(a => a.id === aptId);
  if (!apt) return;
  apt.serviceStatus = stage;
  saveState();
  showToast(`Service status for ${aptId} updated to "${stage}".`, 'success');
  renderDashboard();
}

// FR12: Payment & Invoice Viewer
function payNow(aptId) {
  const apt = state.appointments.find(a => a.id === aptId);
  if (!apt) return;
  apt.paymentStatus = 'Paid';
  saveState();
  showToast(`Payment received for ${apt.invoiceNumber}!`, 'success');
  renderDashboard();
}

function viewInvoice(aptId) {
  const apt = state.appointments.find(a => a.id === aptId);
  if (!apt) return;
  const cust = getUser(apt.customerId) || { name: 'Customer', email: '', phone: '' };
  const veh = getVehicle(apt.vehicleId);
  const srv = getService(apt.serviceId);
  const mech = apt.mechanicId ? getUser(apt.mechanicId) : { name: 'AutoHub Certified Tech' };

  const tax = apt.cost * 0.08;
  const grandTotal = apt.cost + tax;

  document.getElementById('invoiceModalBody').innerHTML = `
    <div class="invoice-box" id="printableInvoice">
      <div class="invoice-header">
        <div>
          <h2 style="color:var(--black); font-weight:800;">AUTO<span style="color:var(--primary-blue);">HUB</span></h2>
          <p style="font-size:0.84rem; color:var(--text-muted);">742 Evergreen Auto Park, Suite 100<br>support@autohub.com • +1 (800) 555-AUTO</p>
        </div>
        <div style="text-align:right;">
          <h3 style="color:var(--primary-blue);">SERVICE INVOICE</h3>
          <p style="font-size:0.88rem;"><strong>${apt.invoiceNumber}</strong><br>Date: ${apt.date}</p>
          <div style="margin-top:6px;">${statusBadge(apt.paymentStatus)}</div>
        </div>
      </div>

      <div class="form-row" style="margin-bottom:20px; font-size:0.9rem;">
        <div>
          <strong>Billed To:</strong><br>
          ${cust.name}<br>
          ${cust.email}<br>
          ${cust.phone}
        </div>
        <div>
          <strong>Vehicle & Service Details:</strong><br>
          Vehicle: ${veh.brand} ${veh.model} (${veh.year})<br>
          Registration: <strong>${veh.number}</strong><br>
          Assigned Mechanic: ${mech.name}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Booking ID</th>
            <th style="text-align:right;">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>${srv.name}</strong><br><small style="color:var(--text-muted);">${srv.description}</small></td>
            <td>${apt.id}</td>
            <td style="text-align:right;">$${apt.cost.toFixed(2)}</td>
          </tr>
          <tr>
            <td colspan="2" style="text-align:right;">Service Tax (8%)</td>
            <td style="text-align:right;">$${tax.toFixed(2)}</td>
          </tr>
          <tr style="background:var(--primary-blue-light);">
            <td colspan="2" style="text-align:right; font-weight:800;">Total Payable</td>
            <td style="text-align:right; font-weight:800; color:var(--primary-blue-dark); font-size:1.1rem;">$${grandTotal.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:18px;">
      ${apt.paymentStatus === 'Pending' ? `<button class="btn btn-success" onclick="payNow('${apt.id}'); closeModal('invoiceModal');"><i class="fa-solid fa-credit-card"></i> Complete Payment</button>` : ''}
      <button class="btn btn-black" onclick="window.print()"><i class="fa-solid fa-print"></i> Print Invoice</button>
    </div>
  `;
  openModal('invoiceModal');
}

// FR13: Rating & Feedback
function setRating(val) {
  selectedRating = val;
  const stars = document.querySelectorAll('#starContainer i');
  stars.forEach((star, idx) => {
    star.classList.toggle('active', idx < val);
  });
}

function submitFeedback(e) {
  e.preventDefault();
  const aptId = document.getElementById('fbAppointmentId').value;
  const comment = document.getElementById('fbComment').value.trim();
  const apt = state.appointments.find(a => a.id === aptId);
  const srv = getService(apt.serviceId);

  state.feedbacks.push({
    id: 'FB-' + Math.floor(100 + Math.random() * 900),
    appointmentId: aptId,
    customerId: state.currentUser.id,
    customerName: state.currentUser.name,
    serviceName: srv.name,
    rating: selectedRating,
    comment,
    date: new Date().toISOString().split('T')[0]
  });

  saveState();
  showToast('Thank you for rating your service!', 'success');
  renderDashboard();
}

// ================= INITIALIZE =================
function renderApp() {
  renderLandingServices();
  if (state.currentUser) {
    enterDashboard();
  } else {
    showLandingPage();
  }
}

document.addEventListener('DOMContentLoaded', renderApp);
