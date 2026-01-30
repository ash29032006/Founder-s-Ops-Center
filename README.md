# Founder's Ops-Center

**Founder's Ops-Center** is an intelligent, AI-powered command center designed to streamline startup operations. It provides a unified dashboard for engineering, marketing, and operational tasks, wrapped in a premium, futuristic interface.


## 🚀 Features

- **🧠 Intelligent Command Bar**: A central input interface that interprets natural language to switch contexts and execute commands.
- **✨ Adaptive Interface**: The dashboard layout dynamically adjusts based on your current focus:
  - **DEBUG Mode**: Expands terminal logs for engineering deep-dives.
  - **MARKET Mode**: Highlights content calendars and campaign metrics.
  - **PLAN Mode**: Focuses on task lists and roadmaps.
- **🎨 Premium Aesthetics**:
  - **Glassmorphism Design**: Frosted glass effects (backdrop-blur) for a modern feel.
  - **Dark Mode Native**: Optimized for low-light environments with vibrant accent colors.
  - **Smooth Animations**: Powered by `framer-motion` for fluid state transitions.
- **📊 Comprehensive Components**:
  - **Terminal Logs**: Monitor system health and deployment status.
  - **Content Calendar**: Visualize marketing schedules.
  - **Key Metrics**: Real-time business KPIs (Revenue, Users).
  - **Operations Tasks**: Priority-based task management.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Language**: JavaScript (ES Modules)

## 📦 Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/founders-ops-center.git
    cd Founders-Ops-Center
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Navigate to `http://localhost:5173` to view the application.

## 📂 Project Structure

```
src/
├── components/          # UI Components
│   ├── CommandBar.jsx   # AI input interface
│   ├── TerminalCard.jsx # System logs display
│   ├── MarketingCard.jsx# Content calendar
│   ├── MetricsCard.jsx  # Business stats
│   └── TaskListCard.jsx # Task management
├── App.jsx              # Main application layout & logic
├── main.jsx             # Entry point
└── index.css            # Global styles (Tailwind + custom)
```

## 🎨 Theme & Customization

The project uses a custom `index.css` setup with Tailwind directives. 
- **Glassmorphism**: Utility classes like `.glass-card` handle the frosted background effects.
- **Background**: An animated mesh gradient provides a dynamic backdrop.
- **Fonts**: Uses the 'Inter' font family from Google Fonts.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
