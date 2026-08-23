# Marketplace Web Application

A full-stack marketplace web platform featuring multi-layer authentication, user role verification, interactive real-time messaging, and a full CRUD product management system.

---

## Key Features

### Authentication & Security Flow
* **Sign Up & Login:** Secure account creation and login mechanisms.
* **Mandatory OTP Verification:** 
  * After registration, users must verify their account via a One-Time Password (OTP) sent to their email.
  * Unverified users are restricted from accessing the Dashboard or any protected routes.
* **Forgot & Reset Password Flow:**
  1. User submits their registered email address.
  2. An OTP is dispatched for identity verification.
  3. Upon successfully validating the OTP, the user is prompted to enter a new password.
  4. Password updates automatically, and the user is redirected to log in with their updated credentials.

---

### Dashboard & Product Marketplace
* **Product Catalog:** Displays all active listings across the platform.
* **Ownership Identification:** 
  * Products created by the logged-in user display a clear badge: `"This is your product"`.
  * Listings from other sellers display actionable buttons: **Order** and **Chat**.
* **Real-time One-to-One Chat:**
  * Buyers can click the **Chat** button on any product listing to initiate a private, direct 1-on-1 conversation with the seller.
* **Full CRUD Product Management:**
  * **Create:** Add new items to the marketplace through the "Add Product" interface.
  * **Read:** View detailed listing information.
  * **Update & Delete:** Manage or remove existing listings seamlessly.

---

### Filtering & Search
* **Keyword Search:** Filter listings by product title or description.
* **Condition Filter:** Filter products by condition (**New** / **Used**).
* **Category Filter:** Browse listings under specific categories:
  * Electronics
  * Bikes
  * Real Estate / House
  * Jobs

---

## Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (ES6+)
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Deployment:**
  * **Frontend:** Hosted on [Vercel](https://vercel.com)
  * **Backend:** Hosted on [Render](https://render.com)

---

## Getting Started Locally

### Prerequisites
* Node.js installed on your machine
* MongoDB instance (Local or MongoDB Atlas)

### Setup Instructions

1. **Clone the Repository:**
   ```bash
   git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
   cd your-repo-name