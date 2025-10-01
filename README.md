# API_TEST

High-performance JSON Server API with built-in optimizations.

🚀 **Live API**: https://api-test-tql9.onrender.com/

## Features

- ⚡ **Gzip Compression**: 70-80% reduction in response size
- 🔄 **Response Caching**: 5-minute cache for GET requests
- 🛡️ **Rate Limiting**: Protection against API abuse
- 🌐 **CORS Optimization**: 24-hour preflight cache
- 📊 **Performance Monitoring**: Built-in request timing
- 🔒 **Production Ready**: Environment-based configuration

## Quick Start

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
```

### Running the Server

```bash
# Development mode
npm start

# Development with auto-reload
npm run dev

# Production mode
npm run start:prod

# Performance analysis
npm run analyze
```

## API Endpoints

- `GET /users` - Get all users
- `GET /posts` - Get all posts
- `GET /comments` - Get all comments
- `GET /admin` - Admin authentication
- `POST /signin` - Sign in
- `POST /signup` - Sign up

Full RESTful API support for all endpoints (GET, POST, PUT, PATCH, DELETE)

## Performance Optimizations

This API includes several performance optimizations:

1. **Compression**: All responses are gzip-compressed
2. **Caching**: GET requests cached with appropriate headers
3. **Rate Limiting**: 100 requests per IP per 15 minutes
4. **CORS**: Optimized with preflight caching
5. **Monitoring**: Response time tracking

See [PERFORMANCE.md](PERFORMANCE.md) for detailed information.

## Configuration

Copy `.env.example` to `.env` and configure:

```env
PORT=3000
NODE_ENV=production
RATE_LIMIT=100
ALLOWED_ORIGINS=https://your-domain.com
```

## Performance Metrics

- **Response Time**: ~30-50ms (cached GET requests)
- **Compression**: 70-80% size reduction
- **Throughput**: 500+ requests/second

## Technologies

- **json-server**: Mock REST API
- **compression**: Gzip compression middleware
- **express-rate-limit**: Rate limiting
- **cors**: CORS handling

## License

ISC

## Author

Jesper Orb
