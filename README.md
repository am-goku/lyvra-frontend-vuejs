# Lyvra Frontend (Vue.js)

The **Lyvra Frontend** is a modern, fast, and responsive web client built with **Vue 3** and **Vite**, designed to deliver a smooth user experience and seamless integration with the Lyvra Backend API.

---

## 🧩 Tech Stack

* **Vue.js 3** – Progressive framework for building dynamic UIs.
* **TypeScript** – Type-safe JavaScript for improved reliability and maintainability.
* **Vite** – Lightning-fast development server and build tool.
* **Tailwind CSS** – Utility-first CSS framework for modern, responsive styling.
* **Pinia** – Lightweight and intuitive state management for Vue.
* **Axios** – HTTP client for API communication.

---

## 🚀 Features

* ⚡ **Blazing-fast builds** with Vite.
* 🎨 **Fully responsive UI** powered by Tailwind CSS.
* 🔒 **Secure API integration** with the Lyvra backend.
* 🧠 **Centralized state management** using Pinia.
* 🔧 **TypeScript-based** for better DX and maintainability.
* 🧱 **Component-based architecture** for scalability.

---

## 📦 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/am-goku/lyvra-frontend-vuejs.git
cd lyvra-frontend-vuejs
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Set Up Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
```

> Replace the value with your backend URL when deploying.

### 4️⃣ Run the App in Development

```bash
npm run dev
```

Your app will be available at **[http://localhost:5173](http://localhost:5173)** by default.

### 5️⃣ Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist` directory.

### 6️⃣ Preview the Production Build

```bash
npm run preview
```

---

## 🧱 Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable Vue components
├── stores/          # Pinia stores (state management)
├── views/           # Page-level Vue components
├── router/          # Vue Router configuration
├── App.vue          # Root component
├── main.ts          # Application entry point
```

---

## 🧪 Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Run in development mode        |
| `npm run build`   | Build for production           |
| `npm run preview` | Preview production build       |
| `npm run lint`    | Lint and fix code style issues |

---

## 🧠 Best Practices

* Use **composition API** for reusable logic.
* Keep components **small and focused**.
* Centralize API calls in dedicated services.
* Follow Tailwind's responsive and dark mode utilities.

---

## 🔗 Integration

The frontend communicates with the **Lyvra Backend (NestJS)** for authentication, data fetching, and core business logic.

Backend Repository → [Lyvra Backend (NestJS)](https://github.com/am-goku/lyvra-backend-nestjs)

---

## 🧾 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## 💡 Author

Developed and maintained by **Gokul Krishna (@am-goku)**.

---

### ✨ Happy Coding with Vue.js!
