# 🎨 WhiteLab - Real-Time Collaborative Whiteboard

A production-ready collaborative whiteboard platform for teams to draw, brainstorm, and create together in real-time.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Documentation](#documentation)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### Core Features
- ✅ Real-time collaborative drawing with <100ms latency
- ✅ Infinite canvas with zoom and pan
- ✅ Rich drawing tools: Pen, Eraser, Shapes, Lines, Arrows, Text
- ✅ Image upload and GIF integration
- ✅ Undo/Redo with full history
- ✅ Live cursor tracking for all participants
- ✅ Layer management
- ✅ Copy/Paste functionality

### Collaboration
- ✅ Create or join parties with unique 6-character codes
- ✅ Support for 1-10 concurrent participants per party
- ✅ Real-time participant list with indicators
- ✅ Automatic state synchronization for new joiners
- ✅ Session persistence and reconnection support

### Technical
- ✅ Built with TypeScript for type safety
- ✅ Fully responsive (Desktop, Tablet, Mobile)
- ✅ Production-ready security (TLS, CORS, validation)
- ✅ Scalable architecture with Redis
- ✅ Containerized with Docker

---

## 🛠️ Tech Stack

### Frontend
- **React 18+** - UI Framework
- **TypeScript 5+** - Type Safety
- **Vite 4+** - Build Tool
- **Fabric.js 5+** - Canvas Library
- **Tailwind CSS 3+** - Styling
- **Zustand 4+** - State Management
- **Socket.IO Client 4+** - Real-Time Communication

### Backend
- **Node.js 18+** - Runtime
- **Express.js 4+** - Web Framework
- **Socket.IO 4+** - WebSocket Library
- **Prisma 4+** - ORM
- **PostgreSQL 14+** - Database
- **Redis 7+** - Cache & Pub/Sub
- **Zod 3+** - Validation

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Local Development
- **GitHub Actions** - CI/CD
- **AWS** - Cloud Platform

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Docker & Docker Compose (optional but recommended)

### Setup

```bash
# Clone repository
git clone https://github.com/yourusername/whitelab.git
cd whitelab

# Install dependencies
npm install

# Frontend
cd client && npm install && cd ..

# Backend
cd server && npm install && cd ..

# Setup environment
cp client/.env.example client/.env.local
cp server/.env.example server/.env.local

# Configure your environment variables
# Edit .env.local files with your settings
```

### Run with Docker Compose (Recommended)

```bash
docker-compose up
```

Services available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- WebSocket: ws://localhost:3001

### Run Manually

**Terminal 1 - Frontend:**
```bash
cd client && npm run dev
```

**Terminal 2 - Backend:**
```bash
cd server && npm run dev
```

---

## 📁 Project Structure

```
whitelab/
├── client/              # React Frontend
│   ├── src/
│   │   ├── pages/       # Route pages
│   │   ├── components/  # UI components
│   │   ├── features/    # Feature modules
│   │   ├── hooks/       # Custom hooks
│   │   ├── services/    # API services
│   │   ├── socket/      # WebSocket client
│   │   ├── canvas/      # Canvas utilities
│   │   ├── utils/       # Helpers
│   │   ├── types/       # TypeScript types
│   │   └── styles/      # Global styles
│   └── package.json
│
├── server/              # Node.js Backend
│   ├── src/
│   │   ├── routes/      # API routes
│   │   ├── controllers/ # Request handlers
│   │   ├── services/    # Business logic
│   │   ├── socket/      # WebSocket handlers
│   │   ├── database/    # DB connection
│   │   ├── middleware/  # Express middleware
│   │   ├── validators/  # Input validation
│   │   ├── config/      # Configuration
│   │   └── types/       # TypeScript types
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
│
├── shared/              # Shared Code
│   ├── types/           # Shared types
│   ├── constants/       # Shared constants
│   └── validators/      # Shared validators
│
├── docs/                # Documentation
├── docker/              # Docker configs
├── config/              # Production configs
├── scripts/             # Utility scripts
├── docker-compose.yml   # Local dev compose
└── README.md
```

See [PROJECT_SETUP.md](./PROJECT_SETUP.md) for detailed structure.

---

## 🏗️ Architecture

### High-Level Architecture

```
┌─────────────────────┐
│   React Frontend    │
│  (Fabric.js Canvas) │
└──────────┬──────────┘
           │ WebSocket
           ▼
┌──────────────────────┐
│  Express Backend     │
│  (Socket.IO Gateway) │
└──────────┬───────────┘
           │
    ┌──────┴──────┐
    ▼             ▼
┌─────────┐  ┌──────────┐
│PostgreSQL  │  Redis  │
└─────────┘  └──────────┘
```

### Key Technologies

- **Real-Time**: WebSocket (Socket.IO) with Redis Pub/Sub
- **Drawing**: Fabric.js canvas library
- **State**: Zustand (frontend), Redis (backend)
- **Sync**: Operational Transformation with conflict resolution
- **Scaling**: Horizontal scaling with Redis adapter

See [ARCHITECTURE.md](./ARCHITECTURE.md) for complete architecture documentation.

---

## 📚 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Complete system architecture (3,129 lines)
- **[README_START_HERE.md](./README_START_HERE.md)** - Role-based navigation guide
- **[PROJECT_SETUP.md](./PROJECT_SETUP.md)** - Detailed setup and structure
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Fast lookup reference
- **[docs/](./docs/)** - API, WebSocket, Database documentation

### Quick Links

- **Architecture Overview**: [ARCHITECTURE.md § 4-5](./ARCHITECTURE.md#4-high-level-architecture)
- **Frontend Architecture**: [ARCHITECTURE.md § 6](./ARCHITECTURE.md#6-frontend-architecture)
- **Backend Architecture**: [ARCHITECTURE.md § 7](./ARCHITECTURE.md#7-backend-architecture)
- **Database Schema**: [ARCHITECTURE.md § 8](./ARCHITECTURE.md#8-database-schema)
- **WebSocket Events**: [ARCHITECTURE.md § 9](./ARCHITECTURE.md#9-real-time-communication-architecture)

---

## 💻 Development

### Install Dependencies

```bash
# Root
npm install

# Frontend
cd client && npm install

# Backend
cd server && npm install

# Shared
cd shared && npm install
```

### Environment Variables

**Frontend** (`client/.env.local`):
```
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3001
```

**Backend** (`server/.env.local`):
```
DATABASE_URL=postgresql://user:password@localhost:5432/whitelab
REDIS_URL=redis://localhost:6379
NODE_ENV=development
PORT=3000
SOCKET_PORT=3001
```

### Database Setup

```bash
cd server

# Run migrations
npx prisma migrate dev

# View database GUI
npx prisma studio

# Seed database (optional)
npm run seed
```

### Development Commands

```bash
# Frontend
cd client
npm run dev          # Start dev server
npm run build        # Production build
npm run test         # Run tests
npm run lint         # Run linter

# Backend
cd server
npm run dev          # Start dev server
npm run build        # Production build
npm run test         # Run tests
npm run lint         # Run linter
```

---

## 🐳 Docker

### Local Development

```bash
# Start all services
docker-compose up

# Stop services
docker-compose down

# View logs
docker-compose logs -f
```

### Production Deployment

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for cloud deployment guide.

---

## 🔒 Security

### Built-In Features

- ✅ TLS 1.3 encryption
- ✅ CORS policy enforcement
- ✅ Rate limiting
- ✅ Input validation (Zod)
- ✅ XSS prevention
- ✅ SQL injection prevention (Prisma)
- ✅ Helmet.js security headers
- ✅ Environment variables (no hardcoded secrets)

### Pre-Production Checklist

- [ ] HTTPS/TLS enabled
- [ ] Database SSL connections
- [ ] Redis password set
- [ ] Environment variables configured
- [ ] Dependencies updated
- [ ] Security audit completed
- [ ] Monitoring enabled

See [docs/SECURITY.md](./docs/SECURITY.md) for security guidelines.

---

## 📊 Performance

### Targets

- Drawing latency: <50ms
- Broadcast latency: <100ms
- Concurrent parties: 1000+
- Page load: <2 seconds
- Uptime: 99.5%

### Optimization

- Canvas rendering optimization (Fabric.js)
- Event throttling
- Redis caching
- CDN for images
- Horizontal scaling support

See [docs/SCALABILITY.md](./docs/SCALABILITY.md) for scaling guide.

---

## 🚀 Deployment

### Supported Platforms

- **AWS** (Recommended) - ECS, RDS, ElastiCache
- **GCP** - Cloud Run, Cloud SQL, Memorystore
- **Heroku** - Dynos, Postgres, Redis
- **Self-Hosted** - Docker, Kubernetes

### Quick Deploy

```bash
# Build Docker images
docker build -f docker/Dockerfile.client -t whitelab-client .
docker build -f docker/Dockerfile.server -t whitelab-server .

# Push to registry
docker push whitelab-client:latest
docker push whitelab-server:latest

# Deploy (platform-specific)
```

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for detailed instructions.

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Write tests
5. Commit: `git commit -am 'Add feature'`
6. Push: `git push origin feature/your-feature`
7. Submit a Pull Request

See [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) for guidelines.

---

## 📖 API Documentation

### REST Endpoints

```
POST   /api/parties/create          Create party
POST   /api/parties/join            Join party
GET    /api/parties/:id             Get party details
POST   /api/files/upload            Upload file
GET    /health                      Health check
```

### WebSocket Events

```
party:join                   Join a party
drawing:stroke:create        Create pen stroke
drawing:object:update        Update object
presence:cursor:update       Update cursor position
sync:request                 Request full state
```

See [docs/API.md](./docs/API.md) and [docs/WEBSOCKET.md](./docs/WEBSOCKET.md) for complete documentation.

---

## 🆘 Troubleshooting

### WebSocket Connection Failed
- Check CORS configuration
- Verify socket port (3001)
- Check firewall rules

### Database Connection Error
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Run migrations: `npx prisma migrate dev`

### Images Not Loading
- Check AWS S3 credentials
- Verify bucket permissions
- Check CORS settings

See [docs/TROUBLESHOOTING.md](./docs/TROUBLESHOOTING.md) for more solutions.

---

## 📝 License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Fabric.js](http://fabricjs.com/) - Canvas manipulation
- [Socket.IO](https://socket.io/) - Real-time communication
- [Prisma](https://www.prisma.io/) - Database ORM
- [React](https://react.dev/) - UI Framework
- [Vite](https://vitejs.dev/) - Build tool

---

## 📞 Support

For support, questions, or bug reports:

- **GitHub Issues**: [Create an issue](https://github.com/yourusername/whitelab/issues)
- **Documentation**: [docs/](./docs/)
- **Email**: support@whitelab.dev

---

## 🗺️ Roadmap

### Phase 2 (Q3 2024)
- Voice/Video integration (WebRTC)
- Advanced permissions system
- Screen sharing

### Phase 3 (Q4 2024)
- Export to PNG/PDF/SVG
- AI shape recognition
- Mobile applications

### Phase 4 (2025)
- Enterprise SSO
- Self-hosted option
- Advanced analytics
- Integrations (Slack, GitHub, Jira)

---

**Made with ❤️ by the WhiteLab team**

👉 **[Get Started](./README_START_HERE.md)** | 📚 **[Architecture](./ARCHITECTURE.md)** | ⚡ **[Quick Reference](./QUICK_REFERENCE.md)**
