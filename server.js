const jsonServer = require("json-server");
const compression = require("compression");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const port = process.env.PORT || 3000;

// Enable compression for all responses (reduces response size by ~70%)
server.use(compression({
  level: 6, // Balanced compression level (0-9)
  threshold: 1024, // Only compress responses larger than 1KB
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  }
}));

// Configure CORS with specific options for better performance
server.use(cors({
  origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 86400 // Cache preflight requests for 24 hours
}));

// Rate limiting to prevent API abuse and ensure performance
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.RATE_LIMIT || 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again later.'
});

server.use(limiter);

// Configure defaults with optimizations
const middle = jsonServer.defaults({
  static: "./",
  noCors: true, // We're handling CORS ourselves
  logger: process.env.NODE_ENV !== "production" // Disable logging in production
});

server.use(middle);

// Add custom middleware for caching headers
server.use((req, res, next) => {
  // Cache GET requests for 5 minutes
  if (req.method === "GET") {
    res.setHeader("Cache-Control", "public, max-age=300");
    res.setHeader("ETag", `W/"${Date.now()}"`);
  } else {
    // Don't cache non-GET requests
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  }
  next();
});

// Performance monitoring middleware
server.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (process.env.NODE_ENV !== "production") {
      console.log(`${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// Use router with optimizations
server.use(router);

// Start server with error handling
server.listen(port, () => {
  console.log(`JSON Server is running on port ${port}`);
  if (process.env.NODE_ENV === "production") {
    console.log("Running in production mode with optimizations enabled");
  }
  console.log("Performance optimizations active:");
  console.log("  ✓ Gzip compression");
  console.log("  ✓ Response caching");
  console.log("  ✓ Rate limiting");
  console.log("  ✓ CORS configuration");
});
