# 🔗 DOBIBEST System Connections Map

## ✅ Complete System Integration

### 🏠 **Landing Page** (`/`)
**Features:**
- Hero section with CTA buttons
- Services showcase
- Pricing table
- Testimonials
- Contact info

**Navigation:**
- "Log Masuk" button → `/login`
- "Tempah Sekarang" button → `/login` (requires login first)
- Mobile menu with same links

**Status:** ✅ Fully Connected

---

### 🔐 **Login / Sign Up Page** (`/login`)
**Features:**
- Toggle between Login & Sign Up modes
- Email + Password validation
- Google login option (Login mode only)
- Demo buttons for quick testing

**Demo Accounts:**
1. **Demo Customer** 👤
   - Email: `ahmad@email.com`
   - Password: `customer123`
   - Routes to: `/dashboard`

2. **Demo Staff** 👨‍💼
   - Email: `staff@dobibest.com`
   - Password: `staff123`
   - Routes to: `/staff`

**Sign Up Fields:**
- Nama Penuh (required)
- Email (required, must have @)
- Telefon (required, min 10 digits)
- Kata Laluan (required, min 6 chars)

**Auto-routing Logic:**
- Email contains "staff" or "admin" → Staff Dashboard (`/staff`)
- Other emails → User Dashboard (`/dashboard`)

**Status:** ✅ Fully Connected

---

## 👤 USER SECTION

### 📊 **User Dashboard** (`/dashboard`)
**Layout:** DashboardLayout with sticky header

**Features:**
- Welcome banner with user name
- Statistics cards (Total Orders, Active, Completed, Loyalty Points)
- Monthly spending chart
- Orders count chart
- Recent orders list with payment status
- Loyalty program card

**Navigation Links:**
- Sidebar: Dashboard, Tempah, Pesanan Saya, Pembayaran, Profil
- Top bar: Search, Notifications, Profile dropdown
- "Tempah Baru" button → `/book`
- "Lihat semua" orders → `/tracking`
- Order items → `/tracking`
- Unpaid orders → "💳 Bayar" button → `/payment`

**Profile Dropdown:**
- Profil Saya → `/profile`
- Log Keluar → `/` (Landing Page)

**Status:** ✅ Fully Connected

---

### 📅 **Book Appointment** (`/book`)
**Layout:** DashboardLayout

**Features:**
- 5-step booking process with progress indicator
- Step 1: Select clothing items with quantity
- Step 2: Choose service type (Wash, Iron, Dry Clean, Both)
- Step 3: Delivery method (Pickup / Delivery with address)
- Step 4: Select date and time slot
- Step 5: Order summary with total price

**Navigation:**
- Each step has Back/Next buttons
- Final step: "Sahkan & Teruskan ke Pembayaran" → `/payment`

**Status:** ✅ Fully Connected

---

### 📦 **Order Tracking** (`/tracking`)
**Layout:** DashboardLayout

**Features:**
- Order list with status badges
- Selected order details
- Progress bar showing completion %
- 7-stage timeline (Diterima → Dijadual → Dicuci → Disetrika → Siap → Penghantaran → Selesai)
- Interactive rating system (for completed orders)
- Estimated completion time
- Real-time status updates

**Timeline Stages:**
1. Pesanan Diterima ✅
2. Penghantaran Dijadual
3. Sedang Dicuci
4. Disetrika
5. Siap
6. Dalam Penghantaran
7. Selesai 🎉

**Status:** ✅ Fully Connected

---

### 💳 **Payment Page** (`/payment`)
**Layout:** DashboardLayout

**Features:**
- 4 payment methods: FPX, Debit Card, Credit Card, e-Wallet
- Bank selection for FPX
- Card details form (for card payments)
- Invoice summary with itemized list
- Total calculation
- Success modal with confetti animation

**Navigation:**
- After successful payment:
  - "Kembali ke Dashboard" → `/dashboard`
  - "Lihat Status Pesanan" → `/tracking`

**Payment Methods:**
1. FPX Online Banking (Maybank, CIMB, RHB, etc.)
2. Debit Card (Visa/Mastercard)
3. Credit Card (Visa/Mastercard/AmEx)
4. e-Wallet (Touch 'n Go, GrabPay, Boost)

**Status:** ✅ Fully Connected

---

### 👨 **User Profile** (`/profile`)
**Layout:** DashboardLayout

**Features:**
- 4 tabs: Maklumat, Alamat, Sejarah Pesanan, Kesetiaan

**Tab 1: Maklumat Peribadi**
- Editable profile fields (Name, Email, Phone, DOB)
- Save confirmation message
- Edit/Save toggle button

**Tab 2: Alamat**
- Multiple saved addresses
- Default address indicator
- Add new address button

**Tab 3: Sejarah Pesanan**
- Complete order history
- Clickable orders → `/tracking`
- Status badges (Aktif/Selesai)

**Tab 4: Kesetiaan**
- Current loyalty points display (120 pts)
- Progress bar to next tier
- Redeemable rewards list
- Interactive redeem buttons
- Reward status tracking

**Loyalty Tiers:**
- Biasa: 0-49 pts
- Perak: 50-99 pts
- Emas: 100-199 pts (Current: 120 pts)
- Platinum: 200+ pts

**Rewards:**
- 50 pts: Diskaun RM3 ✅ (Redeemed)
- 100 pts: Cucian Percuma ✅ (Redeemed)
- 200 pts: Diskaun 20%
- 500 pts: Pakej Premium

**Status:** ✅ Fully Connected

---

## 👨‍💼 STAFF SECTION

### 📊 **Staff Dashboard** (`/staff`)
**Layout:** StaffLayout with dark sidebar

**Features:**
- Welcome banner with date/time
- 6 KPI cards with real-time stats
- Weekly revenue chart (Area Chart)
- Service popularity pie chart
- Recent orders table with live updates

**KPI Cards:**
1. Hasil Hari Ini (Today's Revenue)
2. Pesanan Hari Ini (Today's Orders)
3. Pesanan Menunggu (Pending Orders)
4. Siap Dihantar (Ready for Delivery)
5. Pelanggan Baru (New Customers)
6. Pesanan Selesai (Completed Orders)

**Navigation:**
- Sidebar: Dashboard, Pengurusan Pesanan, Pelanggan, Penghantaran, Laporan
- "Urus Pesanan" button → `/staff/orders`
- "Lihat semua" → `/staff/orders`
- Profile dropdown: Log Keluar → `/`

**Status:** ✅ Fully Connected

---

### 📋 **Order Management** (`/staff/orders`)
**Layout:** StaffLayout

**Features:**
- 5 statistics cards (Total, Pending, Unpaid, Completed, Revenue)
- Advanced filtering: Status + Payment + Search
- Complete order table with all details
- Real-time status updates
- Payment tracking
- Enhanced order detail modal

**Filter Options:**
- **Status:** Semua, Menunggu, Dicuci, Disetrika, Siap, Dihantar, Selesai
- **Payment:** Semua, Sudah Bayar, Belum Bayar
- **Search:** By Order ID or Customer Name

**Table Columns:**
1. ID Pesanan
2. Pelanggan (Name + Phone)
3. Barangan (Items)
4. Servis (Service Type)
5. Harga (Price)
6. Status (Badge)
7. Bayaran (Payment Status Badge)
8. Tarikh (Date)
9. Tindakan (Action Buttons)

**Action Buttons:**
- 👁️ View Details
- 💳 Tandakan Bayar (for unpaid orders)
- ✅ Update Status (for paid orders only)

**Detail Modal Sections:**
1. **Header:** Order ID, Date, Time
2. **Status & Payment Badges:** Visual indicators
3. **Customer Info:** Name, Phone, Email, Delivery Type, Address
4. **Order Details:** Items, Service, Total Price
5. **Status History Timeline:** Expandable/collapsible with checkmarks
6. **Action Buttons:** Mark Paid / Update Status / Close

**Status Workflow:**
```
Menunggu → Dicuci → Disetrika → Siap → Dihantar → Selesai
```

**Payment Rules:**
- ❌ Cannot update status if payment = "Belum Bayar"
- ✅ Can update status only if payment = "Sudah Bayar"

**Status:** ✅ Fully Connected & Enhanced

---

### 👥 **Customer Management** (`/staff/customers`)
**Layout:** StaffLayout

**Features:**
- 4 summary statistics cards
- Filter by tier (Semua, Platinum, Emas, Perak, Biasa)
- Search by name or email
- Customer card grid with details
- Detail drawer with full customer info

**Customer Card Info:**
- Name with avatar
- Email
- Tier badge
- Total orders
- Total spent
- Loyalty points
- Member since date

**Status:** ✅ Fully Connected

---

### 🚚 **Delivery Management** (`/staff/delivery`)
**Layout:** StaffLayout

**Features:**
- Delivery queue management
- Driver assignment
- Route optimization
- Status tracking

**Status:** ✅ Connected (Basic)

---

### 📈 **Reports & Analytics** (`/staff/reports`)
**Layout:** StaffLayout

**Features:**
- Revenue reports
- Order statistics
- Customer analytics
- Performance metrics

**Status:** ✅ Connected (Basic)

---

## 🎨 **Common Components**

### **DashboardLayout**
- Green gradient sidebar with logo
- User badge with loyalty points
- Main navigation menu
- Sticky header with search, notifications, profile
- Logout functionality

### **StaffLayout**
- Dark sidebar (#1B1B1B)
- Staff badge with role
- Staff navigation menu
- Sticky header with notifications, profile
- Logout functionality

**Both Layouts Feature:**
- Responsive design (mobile sidebar)
- Sticky header with z-index 100
- Dropdowns with z-index 9999
- Glassmorphism effects
- Smooth animations

---

## 🔄 **Complete User Flows**

### **Flow 1: Guest → Customer Registration → Booking**
```
/ (Landing) 
  → Click "Tempah Sekarang"
  → /login
  → Toggle to "Sign Up"
  → Fill form (Name, Email, Phone, Password)
  → Click "Daftar Akaun"
  → Auto redirect to /dashboard
  → Click "Tempah Baru" 
  → /book
  → Complete 5 steps
  → /payment
  → Complete payment
  → /tracking (view order status)
```

### **Flow 2: Customer Login → Track Order → Pay**
```
/ (Landing)
  → Click "Log Masuk"
  → /login
  → Click "Demo Customer" OR enter email/password
  → /dashboard
  → See unpaid order
  → Click "💳 Bayar"
  → /payment
  → Complete payment
  → Click "Lihat Status Pesanan"
  → /tracking
  → Rate order (if completed)
```

### **Flow 3: Staff Login → Manage Orders → Update Status**
```
/ (Landing)
  → Click "Log Masuk"
  → /login
  → Click "Demo Staff" OR enter staff email
  → /staff (Staff Dashboard)
  → View KPI cards and pending orders
  → Click "Urus Pesanan"
  → /staff/orders
  → Filter by "Belum Bayar"
  → Click order 👁️ to view details
  → Click "Tandakan Bayar"
  → Payment status updates to "Sudah Bayar"
  → Click "Update Status" button
  → Order advances to next stage
  → Modal updates with new timeline
  → Close and see updated table
```

### **Flow 4: Complete Order Lifecycle (Staff View)**
```
New Order Arrives (Menunggu, Belum Bayar)
  → Staff marks as paid
  → Status: Menunggu → Dicuci
  → Staff updates: Dicuci → Disetrika
  → Staff updates: Disetrika → Siap
  → Staff updates: Siap → Dihantar
  → Driver delivers
  → Staff updates: Dihantar → Selesai
  → Customer receives notification
  → Customer can rate order
```

---

## ✅ **All Connections Verified**

### **Navigation Links:** ✅
- Landing → Login ✅
- Login → Dashboard (User/Staff) ✅
- Dashboard → All user pages ✅
- Staff Dashboard → All staff pages ✅
- Logout → Landing ✅

### **Data Flow:** ✅
- Login credentials → Route determination ✅
- Order creation → Payment → Tracking ✅
- Payment status → Order actions ✅
- Status updates → Timeline updates ✅
- Profile edits → Save confirmation ✅
- Reward redemption → Status update ✅

### **UI Components:** ✅
- Sticky headers with dropdowns ✅
- Responsive layouts ✅
- Animations and transitions ✅
- Error handling and validation ✅
- Loading states ✅
- Success confirmations ✅

### **Features Working:** ✅
- Authentication & routing ✅
- Order management (User & Staff) ✅
- Payment processing ✅
- Status tracking ✅
- Profile management ✅
- Loyalty system ✅
- Customer management ✅
- Statistics & analytics ✅

---

## 🚀 **Everything is Connected!**

**Server Running:** http://localhost:5173/

**Test Complete Flows:**
1. Register → Book → Pay → Track → Rate
2. Staff Login → View Orders → Update Status → Manage Customers
3. Profile → Edit Info → View History → Redeem Rewards

**All features are working together seamlessly! 🎉**
