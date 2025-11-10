import App from "./pages/app.js";
import { pushManager } from "./utils/push-manager.js";
import { navigation } from "./components/navigation.js";

console.log("🚀 Memulai Cerita di Sekitarmu...");

const app = new App({
  drawerButton: document.querySelector("#drawer-button"),
  navigationDrawer: document.querySelector("#navigation-drawer"),
  content: document.querySelector("#main-content"),
});

let appInitialized = false;

// Handle routing
window.addEventListener("hashchange", () => app.renderPage());
window.addEventListener("load", async () => {
  if (appInitialized) return;
  appInitialized = true;

  await app.renderPage();
  console.log("✅ Aplikasi berhasil dimulai");

  // Initialize PWA features
  await initializePWA();
});

// ✅ PWA Initialization
async function initializePWA() {
  try {
    console.log("📱 Initializing PWA features...");

    // Initialize Service Worker
    await initializeServiceWorker();

    // Initialize Push Notifications
    await initializePushNotifications();

    console.log("✅ PWA features initialized successfully");
  } catch (error) {
    console.error("❌ PWA initialization failed:", error);
  }
}

// ✅ Service Worker Registration
async function initializeServiceWorker() {
  // NONAKTIFKAN di development
  if (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
  ) {
    console.log("💻 Development: Service Worker dinonaktifkan");
    return;
  }

  // HANYA di production
  if ("serviceWorker" in navigator) {
    try {
      // Gunakan path relatif
      const registration = await navigator.serviceWorker.register("./sw.js", {
        scope: "./",
      });

      console.log("✅ Service Worker registered:", registration);

      // Check for updates
      registration.addEventListener("updatefound", () => {
        const newWorker = registration.installing;
        console.log("🔄 New Service Worker found:", newWorker.state);
      });
    } catch (error) {
      console.log("ℹ️ Service Worker registration failed:", error);
    }
  }
}

// ✅ Push Notifications
async function initializePushNotifications() {
  try {
    const pushSupported = await pushManager.init();
    if (pushSupported) {
      await navigation.init();
      console.log("✅ Push notifications initialized");
    }
  } catch (error) {
    console.error("❌ Push notifications failed:", error);
  }
}

window.app = app;
