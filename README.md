# Domain Availability Checker 🚀

A professional full-stack web application to check domain availability using the GoDaddy API. Built with React (Vite), Node.js, and Tailwind CSS.

## ✨ Features

- **Real-time Availability Check**: Instant feedback on domain availability.
- **Price Display**: Shows current pricing for available domains.
- **Domain Suggestions**: Suggests alternative extensions and names.
- **Dark Mode**: Sleek, modern design with full dark mode support.
- **Responsive Design**: Optimized for mobile and desktop screens.
- **Secure**: Sensitive API keys are managed safely on the backend.

## 🛠 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Axios, Lucide Icons.
- **Backend**: Node.js, Express, GoDaddy REST API.
- **Security**: Helmet, Express Rate Limit, Environment Variables.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- GoDaddy API Key & Secret ([Get it here](https://developer.godaddy.com/keys))

### Installation

1. **Clone the repository** (or download the source):
   ```bash
   cd domain-checker
   ```

2. **Setup Backend**:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory:
   ```env
   GODADDY_API_KEY=your_api_key
   GODADDY_API_SECRET=your_secret
   PORT=5000
   ```
   Start the backend:
   ```bash
   npm run dev
   ```

3. **Setup Frontend**:
   ```bash
   cd ../client
   npm install
   ```
   Start the frontend:
   ```bash
   npm run dev
   ```

## 🔐 Security

The GoDaddy API keys are kept secure on the backend. The frontend only communicates with your local Node.js server, ensuring that your credentials are never exposed to the client.

## 📌 Deployment

- **Backend**: Can be deployed to Render, Railway, or Heroku.
- **Frontend**: Optimized for Vercel or Netlify.

---

Built with ❤️ by Antigravity (Google DeepMind)
