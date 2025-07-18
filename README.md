# 🏢 Apartment Management System(Livingly)

A **full-stack MERN (MongoDB, Express, React, Node)** application for **managing apartment rentals, tenants, rent payments, and admin controls**, with **Stripe payment integration, JWT authentication, and role-based access**.

---

# Preview: https://apartment-auth-e655a.web.app/

## 🚀 Features

✅ **Tenant Dashboard**

- View rent details and payment history.
- Pay monthly rent securely via **Stripe**.
- Apply **coupons** for discounts.

✅ **Admin Dashboard**

- Manage users, tenants, and payments.
- Generate and manage coupons.
- View and analyze payment histories.

✅ **Authentication & Authorization**

- JWT-based secure authentication.
- Role-based access control (admin, tenant, user).

✅ **Payments**

- Integrated **Stripe payment gateway**.
- Records payments with discount tracking.

✅ **Responsive UI**

- Built with **Tailwind CSS**, **Framer Motion animations**, and **React Icons** for clean, modern user experience.

---

## 🛠️ Tech Stack

- **Frontend:** React, React Router, Tailwind CSS, Framer Motion, React Icons, SweetAlert2
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** Firebase Auth, JWT
- **Payments:** Stripe
- **Deployment:** Vercel (client), Render/Heroku (server)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository:

```bash
git clone https://github.com/yourusername/apartment-management.git
cd apartment-management
```

### 2️⃣ Install dependencies:

```bash
# For client
cd client
npm install

# For server
cd ../server
npm install
```

### 3️⃣ Configure Environment Variables:

- **Client (`client/.env`):**

  ```
  VITE_STRIPE_PUBLISHABLE_KEY=your_publishable_key
  VITE_API_URL=https://your-server-url.com
  ```

- **Server (`server/.env`):**
  ```
  PORT=5000
  MONGODB_URI=your_mongodb_connection_string
  STRIPE_SECRET_KEY=your_stripe_secret_key
  JWT_SECRET=your_jwt_secret
  ```

### 4️⃣ Run the project:

```bash
# For client
cd client
npm run dev

# For server
cd ../server
npm start
```

---

## 💻 Deployment

- **Frontend:** Vercel
- **Backend:** Render/Heroku
- Add your environment variables to your deployment platform’s environment configuration.

---

## 📸 Screenshots

|                                Tenant Dashboard                                |                              Payment Page                              |
| :----------------------------------------------------------------------------: | :--------------------------------------------------------------------: |
| ![Tenant Dashboard](https://via.placeholder.com/400x200?text=Tenant+Dashboard) | ![Payment Page](https://via.placeholder.com/400x200?text=Payment+Page) |

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss improvements or features.

---

## 📬 Contact

For any queries, suggestions, or support:

Email: riadb469@gmail.com
+880 1647380283

---

## ⭐ If you found this project helpful, please give it a star on GitHub!

---
