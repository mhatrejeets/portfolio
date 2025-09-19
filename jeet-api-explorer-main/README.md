
# 🚀 Jeet Mhatre – API Portfolio


An interactive, API-driven portfolio for Jeet S. Mhatre, built with React, Vite, and TypeScript. Explore backend development skills, projects, and experience through a Postman-style interface with live mock API responses.


## ✨ Features

- 🧩 **API-First Portfolio:** Browse all information as if you are using a real API.
- 📨 **Postman-like UI:** Request builder, response viewer, and endpoint navigation.
- 🛠️ **Mock API:** All data is served from a local mock API for instant feedback.
- 🔀 **Dynamic Routing:** Navigate using the sidebar or by entering routes manually.
- 🖥️ **Live JSON Rendering:** Pretty-printed, collapsible JSON responses with clickable links.
- 📱 **Responsive Design:** Works great on desktop and mobile.


## 🏁 Getting Started


### 📦 Prerequisites
- Node.js (v18 or higher recommended)
- npm or bun


### ⚡ Installation

1. 🧑‍💻 Clone the repository:
   ```sh
   git clone https://github.com/mhatrejeets/jeet-api-explorer.git
   cd jeet-api-explorer-main
   ```
2. 📥 Install dependencies:
   ```sh
   npm install
   # or
   bun install
   ```
3. ▶️ Start the development server:
   ```sh
   npm run dev
   # or
   bun run dev
   ```
4. 🌐 Open [http://localhost:5173](http://localhost:5173) in your browser.


## 🗂️ Project Structure

```
jeet-api-explorer-main/
  public/           # Static assets (favicon, robots.txt, etc.)
  src/
    components/     # UI components (Navigation, RequestBuilder, etc.)
    pages/          # Route components
    utils/          # Mock API logic
    hooks/          # Custom React hooks
    lib/            # Utility functions
  index.html        # Main HTML file
  package.json      # Project metadata and scripts
  vite.config.ts    # Vite configuration
```


## 🔗 Main Endpoints

- `/` – 🏠 Home/profile
- `/about` – 👤 About Jeet
- `/projects` – 🗃️ Project list
- `/projects/:slug` – 📄 Project details
- `/experience` – 💼 Experience
- `/resume` – 📝 Resume (JSON)
- `/resume.pdf` – 📄 Resume (PDF)
- `/mycontact` – 📬 Contact info
- `/contact` – ✉️ Send a message (POST)
- `/help` – 🆘 API documentation


## 🎨 Customization
- ✏️ Edit `src/utils/mockApi.ts` to update or add API responses.
- 🧭 Update navigation in `src/components/Navigation.tsx`.
- 🎨 Change UI styles in `src/index.css` and Tailwind config.


## 🙏 Credits
- Built by Jeet S. Mhatre
- UI inspired by Postman and modern API explorers


## 📄 License
MIT
