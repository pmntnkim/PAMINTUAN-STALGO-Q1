# 🛍️ INDU E-Commerce Full-Stack Rehaul: Everyday Filipino Style

This project is a modern, responsive full-stack application serving as the dedicated e-commerce platform for **INDU Lifestyle**, a local Filipino clothing brand. It is built using **React** (Frontend) and **Django** (Backend) to provide a fast, branded, and intuitive online shopping experience.

The frontend was bootstrapped with [Create React App](https://github.com/facebook/create-react-app), and the backend is powered by Django REST Framework.

---

## 🌟 Client Background: INDU Lifestyle

INDU Lifestyle is a local clothing brand founded in Angeles City, Philippines, with a mission: *"To make fashion accessible, comfortable, and confidently expressive for every Filipino."*

The brand focuses on offering **stylish, comfortable, and affordable pieces** designed for real life, including everyday essentials, versatile basics, and trend-driven apparel for men and women.

* **Physical Location:** Ground Floor of Bartmall Building, Sto. Rosario, Angeles City.
* **Current Primary Platform Reference:** [INDU Lifestyle Facebook Page](https://www.facebook.com/indulifestyle) (@indulifestyle)

### Justification for the Website Rehaul

A dedicated website is essential for the brand's long-term growth and professionalism, as their reliance on social media and third-party marketplaces presents limitations:

1.  **Brand Control and Professionalism:** Reliance on platforms like Facebook and Shopee limits the brand's ability to fully control the user interface and overall aesthetic. A dedicated site creates a centralized, professional digital identity.
2.  **Unifying the Customer Journey:** The current process requires customers to move between platforms (Facebook for brand info/updates and Shopee for purchasing). This website serves as the single source of truth, uniting information and transactions.
3.  **Scalability and Feature Integration:** A custom e-commerce foundation provides the necessary structure to easily integrate future features like advanced cart functionality, payment gateways, and SEO optimization—capabilities restricted by third-party platforms.
4.  **Data Ownership:** Owning the primary sales channel allows INDU to gather valuable first-party customer data and analytics, crucial for targeted marketing and inventory planning.

---

## 🚀 Getting Started

Follow these steps to set up and run the INDU E-Commerce frontend locally.

### Prerequisites

You must have the following installed on your machine:
*   **Node.js** and **npm** (for the frontend)
*   **Python 3.x** (for the backend)

### Installation and Setup

1.  **Clone the Repository:**
    ```bash
    git clone [YOUR_REPOSITORY_URL]
    cd INDU
    ```

2.  **Backend Setup (Django):**
    Open a terminal and navigate to the backend folder:
    ```bash
    cd backend
    # Create virtual environment (optional but recommended)
    # python -m venv env
    # source env/bin/activate  (Mac/Linux) or .\env\Scripts\activate (Windows)

    # Install dependencies
    pip install django djangorestframework django-cors-headers

    # Setup Database & Seed Data
    python manage.py migrate
    python manage.py seed_products

    # Run Server
    python manage.py runserver
    ```

3.  **Frontend Setup (React):**
    Open a *new* terminal window and navigate to the frontend folder:
    ```bash
    cd frontend
    npm install
    npm start
    ```
    The application will open automatically in your browser at http://localhost:3000.

---

## 🗺️ Application Routes and Screens

The application is a Single Page Application (SPA) structured around key pages, handled by React Router.

| Route Path | Screen Component | Purpose and Content |
| :--- | :--- | :--- |
| **`/`** | `HomeScreen.jsx` | **Home / Landing Page**. Brand introduction, mission, "About INDU" sections, and the main hero banner with a link to the shop. |
| **`/menu`** | `MenuScreen.jsx` | **Product Catalog Page**. The main shop view. Displays all products fetched from the **Django API** in a responsive grid. |
| **`/product/:id`** | `ProductScreen.jsx` | **Single Product Details Page**. Shows item-specific details, including image, description, price, detailed rating/reviews, stock status, and an "Add to Cart" button. |

## 🛠️ Built With

**Frontend:**
* **React:** Core library for building the UI.
* **React Router DOM:** For handling client-side routing.
* **React-Bootstrap:** For responsive styling and reusable UI components.

**Backend:**
*   **Django & Django REST Framework:** For the API and server logic.
*   **SQLite:** Default database for development.

---

## 📦 Available Scripts (Standard CRA)

In the project directory, you can run the following standard scripts:

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance. Your app is ready to be deployed!

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!** This command copies configuration files and dependencies into your project, giving you full control over the build process.

---

## 📚 Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).