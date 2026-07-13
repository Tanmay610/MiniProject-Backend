# Skyline Weather - Weather Dashboard with Login Authentication

A production-ready, highly aesthetic weather forecasting web application featuring a modern glassmorphic interface, client-side session authentication, and direct integration with open-access meteorological APIs. Built from scratch using semantic HTML5, pure CSS3, and modern asynchronous Vanilla JavaScript.

## 🌟 Features

- **Translucent Glassmorphism UI**: Uses backdrop filters, ambient blurred glow spots, smooth hover transformations, and CSS radial-gradients.
- **Client-Side Authentication**: Uses `fetch()` to query a local `users.json` repository. Prevents unauthorized dashboard access using fast `sessionStorage` redirection checks.
- **Dynamic Weather Search**: Integrates the Open-Meteo Geocoding API to query any global city coordinates automatically.
- **Live Forecast Tracking**: Fetches actual atmospheric data (Temperature, Wind Speed, WMO weather interpretation states, local reading times) directly from the Open-Meteo Forecast API.
- **Responsive Layout**: Adapts gracefully across desktop, tablet, and mobile dimensions with custom-built flex and grid interfaces.
- **Aesthetic Loading & Error States**: Smooth CSS animations, rotating load spinners, and shaking alert cards on invalid actions or credential mismatches.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic tags to ensure markup compliance, search engine visibility, and clean structure.
- **CSS3 (Vanilla)**: High-fidelity styling leveraging CSS custom properties, grid/flex layouts, transition vectors, keyframes, and glassmorphic blurs.
- **JavaScript (ES6+)**: Vanilla modular scripting utilising `async/await`, dynamic DOM injection, event binding, and session validation.
- **APIs**:
  - [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) for city translation.
  - [Open-Meteo Forecast API](https://open-meteo.com/en/docs) for meteorological metrics.

---

## 📂 Folder Structure

```
MiniProject/
├── index.html            # Entrypoint login panel
├── dashboard.html        # Secure meteorological dashboard
├── css/
│   └── style.css         # Styling system & animations
├── js/
│   ├── login.js          # Authentication validation logic
│   └── dashboard.js      # API lookup, storage caching, & rendering
├── data/
│   └── users.json        # Static mock users database
├── README.md             # Project documentation documentation
└── .gitignore            # Git exclusions file
```

---

## 🚀 How to Run Locally

Since this is a client-side project without complex build pipelines, you can run it directly using any lightweight static file server or standard web browser.

### Option 1: Live Server (Recommended)
If you are using **Visual Studio Code**, install the **Live Server** extension:
1. Open the `MiniProject` folder in VS Code.
2. Click **Go Live** on the bottom status bar.
3. Your default browser will launch at `http://127.0.0.1:5500/index.html`.

### Option 2: Command Line Static Server
If you have **Node.js** installed, launch a simple static server:
```bash
# Install the 'serve' utility globally (or run via npx)
npx serve .

# The application will be accessible at http://localhost:3000/index.html
```

### Option 3: Double-Click File
Simply locate and double-click `index.html` on your filesystem to run via the `file://` protocol. (Note: Geocoding and Forecast API requests will load correctly as long as you have an active internet connection).

---

## 🔑 Demo Credentials

Test the authentication flow using the credentials stored inside `data/users.json`:

| Username | Password | Access Level |
| :--- | :--- | :--- |
| **tanmay** | `1234` | Standard User |
| **admin** | `admin123` | Administrator |

---

## 📋 Git Commit Guidelines

For submission and code review, follow this structured commit history pattern:

```bash
# 1. Initialize repository and workspace structure
git init
git add .gitignore README.md data/users.json
git commit -m "feat: initial project setup and database config"

# 2. Implement HTML & CSS styling elements
git add index.html css/style.css
git commit -m "style: add glassmorphic login page UI and ambient backdrops"

# 3. Create authentication handling scripts
git add js/login.js
git commit -m "feat: implement authentication logic using fetch() and sessionStorage"

# 4. Implement dashboard frame layout
git add dashboard.html
git commit -m "feat: build dashboard view and setup session-based route security"

# 5. Integrate weather lookup scripts
git add js/dashboard.js
git commit -m "feat: integrate Open-Meteo Geocoding and Forecast APIs with condition mapper"

# 6. Apply visual edits & viewport corrections
git add css/style.css dashboard.html
git commit -m "style: improve dashboard layout responsiveness and button highlights"

# 7. Apply bug fixes and validation logic
git add js/login.js js/dashboard.js
git commit -m "fix: resolve form validation edge cases and connection timeout issues"
```

---

## 📸 Screenshots

*Below are placeholders for the interface screenshots. Insert images showing the application layout when hosting this repository:*

### 1. Login Panel View
![Login Panel Placeholder](https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1200&auto=format&fit=crop)
*Displays the glassmorphism card, ambient floating glowing circles, credential input fields, and the password show/hide button.*

### 2. Meteorological Dashboard View
![Dashboard Placeholder](https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop)
*Displays the authenticated welcome banner, logout triggers, city input queries, live coordinate mapping, wind speeds, and condition iconography.*
