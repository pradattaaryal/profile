// Older cached pages still request this TypeScript entry.
// Loading the real entry lets those tabs render, then the app drops the stale worker.
import "./main.jsx";
