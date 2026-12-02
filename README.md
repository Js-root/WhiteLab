
# 🎨 WhiteLab - Open-Source Collaborative Whiteboard

An open-source, real-time collaborative whiteboard built for everyone — empowering creativity, learning, brainstorming, and collaboration.

WhiteLab was created with a simple belief: technology should bring people together, make knowledge more accessible, and give everyone the freedom to create.

Whether you're a student, educator, developer, designer, or simply someone with an idea, WhiteLab provides a shared space to bring your thoughts to life.

Built for the community, powered by open source. 💙

🌐 **[Try WhiteLab](https://white-lab-client.vercel.app/)**

![Open Source](https://img.shields.io/badge/Open%20Source-Yes-brightgreen?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
![Contributions](https://img.shields.io/badge/Contributions-Welcome-orange?style=flat-square)
![Community](https://img.shields.io/badge/Built%20for-the%20Community-purple?style=flat-square)

---

## 💙 Our Mission

WhiteLab is a small effort to give back to the community that makes building, learning, and creating possible.

Our goal is to make digital collaboration accessible to everyone while providing an open platform where developers can learn, experiment, and contribute.

- Make collaborative tools more accessible.
- Empower students and educators through interactive learning.
- Encourage creativity, teamwork, and knowledge sharing.
- Provide developers with a practical open-source learning resource.
- Create a welcoming environment for contributors of all experience levels.
- Build technology that benefits the community.

WhiteLab is more than a whiteboard — it's a shared space for ideas.

---

## 📋 Table of Contents

- [Our Mission](#-our-mission)
- [Who Is WhiteLab For?](#-who-is-whitelab-for)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Architecture](#️-architecture)
- [Documentation](#-documentation)
- [Development](#-development)
- [Docker](#-docker)
- [Security](#-security)
- [Performance](#-performance)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [API Documentation](#-api-documentation)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)
- [Acknowledgments](#-acknowledgments)
- [Support](#-support)
- [Roadmap](#️-roadmap)

---

## 🌍 Who Is WhiteLab For?

WhiteLab is designed for anyone who wants to think, learn, and create together.

| Community | Purpose |
|---|---|
| 🎓 Students | Collaborative studying, visual notes, and group projects |
| 📚 Educators | Interactive lessons and visual explanations |
| 💻 Developers | System architecture, technical discussions, and brainstorming |
| 🎨 Designers | Wireframing, sketches, and creative exploration |
| 🤝 Teams | Remote collaboration, planning, and idea sharing |
| 🌱 Open-Source Learners | Learning modern full-stack development |
| 💡 Everyone | Expressing ideas and creating something meaningful |

No matter your background or experience, there's a space for you on WhiteLab.

---

## ✨ Features

### Core Features

- ✅ Live collaborative drawing
- ✅ Unlimited workspace with panning and zooming
- ✅ Pen, eraser, geometric shapes, arrows, lines, and text tools
- ✅ Upload images and integrate GIFs
- ✅ Undo and redo drawing operations
- ✅ View other participants' cursors in real time
- ✅ Manage canvas layers
- ✅ Copy and paste canvas elements

### Collaboration

- ✅ Join or host sessions through unique six-character codes
- ✅ Sessions designed for up to 10 simultaneous participants
- ✅ Live participant information
- ✅ Canvas synchronization when participants join
- ✅ Persistent sessions and reconnection capabilities

### Technical

- ✅ Type-safe development with TypeScript
- ✅ Responsive layouts across desktop, tablet, and mobile
- ✅ Security-focused application architecture
- ✅ Redis-powered infrastructure for scalability
- ✅ Docker-based development and deployment

---

## 🛠️ Tech Stack

WhiteLab uses modern open-source technologies, making it a useful resource for developers interested in building real-time collaborative applications.

### Frontend

- **React 18+** — User interface development
- **TypeScript 5+** — Static typing
- **Vite 4+** — Development and build tooling
- **Fabric.js 5+** — Interactive canvas rendering
- **Tailwind CSS 3+** — User interface styling
- **Zustand 4+** — Application state
- **Socket.IO Client 4+** — Live communication

### Backend

- **Node.js 18+** — JavaScript runtime
- **Express.js 4+** — HTTP server framework
- **Socket.IO 4+** — Bidirectional communication
- **Prisma 4+** — Database access
- **PostgreSQL 14+** — Persistent storage
- **Redis 7+** — Caching and message distribution
- **Zod 3+** — Schema validation

### DevOps

- **Docker** — Application containers
- **Docker Compose** — Multi-service development
- **GitHub Actions** — Automated workflows
- **AWS** — Cloud infrastructure

---

## 🚀 Quick Start

Want to explore the codebase, run WhiteLab locally, or build something of your own? Follow the steps below to get started.

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Docker and Docker Compose (optional)

### Setup

```bash
# Clone the repository
git clone https://github.com/Js-root/WhiteLab.git
cd WhiteLab

# Install root dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..

# Install backend dependencies
cd server
npm install
cd ..

# Prepare environment configurations
cp client/.env.example client/.env.local
cp server/.env.example server/.env.local
```

Update the environment files with your local configuration before starting the application.

### Run with Docker Compose (Recommended)

```bash
docker-compose up
```

Local service addresses:

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- WebSocket: ws://localhost:3001

### Run Manually

**Terminal 1 — Frontend**

```bash
cd client
npm run dev
```

**Terminal 2 — Backend**

```bash
cd server
npm run dev
```

---

## 📁 Project Structure

```text
WhiteLab/
├── client/                 # Frontend application
│   ├── src/
│   │   ├── pages/          # Application pages
│   │   ├── components/     # Reusable UI
│   │   ├── features/       # Application features
│   │   ├── hooks/          # React hooks
│   │   ├── services/       # External communication
│   │   ├── socket/         # Socket connections
│   │   ├── canvas/         # Drawing functionality
│   │   ├── utils/          # Utility functions
│   │   ├── types/          # Type definitions
│   │   └── styles/         # Application styling
│   └── package.json
│
├── server/                 # Backend application
│   ├── src/
│   │   ├── routes/         # HTTP endpoints
│   │   ├── controllers/    # Endpoint controllers
│   │   ├── services/       # Application logic
│   │   ├── socket/         # Real-time event handling
│   │   ├── database/       # Database utilities
│   │   ├── middleware/     # Request middleware
│   │   ├── validators/     # Validation schemas
│   │   ├── config/         # Server settings
│   │   └── types/          # Backend types
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
│
├── shared/                 # Common application modules
│   ├── types/
│   ├── constants/
│   └── validators/
│
├── docs/                   # Project documentation
├── docker/                 # Container configurations
├── config/                 # Deployment settings
├── scripts/                # Automation utilities
├── docker-compose.yml
└── README.md
```

Refer to [PROJECT_SETUP.md](./PROJECT_SETUP.md) for additional project organization details.

---

## 🏗️ Architecture

WhiteLab follows a modular architecture intended to make the project easier to understand, maintain, extend, and contribute to.

### High-Level Architecture

```text
        ┌─────────────────────────┐
        │     React Frontend      │
        │     Fabric.js Canvas    │
        └────────────┬────────────┘
                     │
                 WebSocket
                     │
                     ▼
        ┌─────────────────────────┐
        │     Express Backend     │
        │    Socket.IO Gateway    │
        └────────────┬────────────┘
                     │
             ┌───────┴───────┐
             ▼               ▼
       ┌──────────┐    ┌──────────┐
       │PostgreSQL│    │  Redis   │
       └──────────┘    └──────────┘
```

### Key Technologies

- **Communication:** Socket.IO and Redis Pub/Sub
- **Rendering:** Fabric.js
- **State management:** Zustand and Redis
- **Synchronization:** Operational Transformation and conflict handling
- **Scalability:** Redis adapter for distributed server instances
- **Persistence:** PostgreSQL with Prisma

Developers interested in understanding how real-time systems work are encouraged to explore the architecture and experiment with the implementation.

Read [ARCHITECTURE.md](./ARCHITECTURE.md) for more information.

---

## 📚 Documentation

WhiteLab is intended to be both a useful application and an educational resource for the developer community.

The documentation helps developers explore the concepts behind collaborative applications, including WebSockets, canvas rendering, state synchronization, backend development, and distributed systems.

Whether you're building your first full-stack application or exploring more advanced software architecture, feel free to use WhiteLab as a learning resource.

### Available Documentation

| Document | Description |
|---|---|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design and architectural decisions |
| [README_START_HERE.md](./README_START_HERE.md) | Starting point for different contributors |
| [PROJECT_SETUP.md](./PROJECT_SETUP.md) | Installation and codebase organization |
| [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) | Development reference |
| [docs/](./docs/) | Additional technical documentation |

### Quick Links

- [Architecture Overview](./ARCHITECTURE.md#4-high-level-architecture)
- [Frontend Architecture](./ARCHITECTURE.md#6-frontend-architecture)
- [Backend Architecture](./ARCHITECTURE.md#7-backend-architecture)
- [Database Schema](./ARCHITECTURE.md#8-database-schema)
- [Real-Time Communication](./ARCHITECTURE.md#9-real-time-communication-architecture)

You are encouraged to explore, modify, and experiment with the source code.

---

## 💻 Development

### Install Dependencies

Run the following commands from the project root.

```bash
npm install

cd client
npm install
cd ..

cd server
npm install
cd ..

cd shared
npm install
cd ..
```

### Environment Variables

**Frontend** (`client/.env.local`):

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3001
```

**Backend** (`server/.env.local`):

```env
DATABASE_URL=postgresql://user:password@localhost:5432/whitelab
REDIS_URL=redis://localhost:6379
NODE_ENV=development
PORT=3000
SOCKET_PORT=3001
```

Replace example database credentials with your own local credentials. Never commit private environment variables or secrets.

### Database Setup

```bash
cd server

# Apply development migrations
npx prisma migrate dev

# Open Prisma Studio
npx prisma studio

# Populate sample data (optional)
npm run seed
```

### Development Commands

**Frontend**

```bash
cd client

npm run dev
npm run build
npm run test
npm run lint
```

**Backend**

```bash
cd server

npm run dev
npm run build
npm run test
npm run lint
```

---

## 🐳 Docker

Docker provides a convenient way for contributors to work with a consistent development environment.

### Local Development

```bash
# Launch the application services
docker-compose up

# Shut down services
docker-compose down

# Follow application logs
docker-compose logs -f
```

### Production Deployment

Refer to [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for deployment configuration and infrastructure guidance.

---

## 🔒 Security

Security and user privacy are important considerations when building collaborative tools.

WhiteLab's security design includes the following mechanisms.

### Security Features and Practices

- TLS encryption
- Cross-origin request policies
- Request rate limiting
- Zod-based input validation
- Cross-site scripting mitigation
- Parameterized database access through Prisma
- Helmet HTTP security headers
- Environment-based secret management

### Pre-Production Checklist

- [ ] Configure HTTPS and TLS
- [ ] Enable secure database connections
- [ ] Protect Redis with authentication
- [ ] Configure environment secrets
- [ ] Review and update dependencies
- [ ] Conduct a security audit
- [ ] Configure application monitoring

Security improvements and responsible vulnerability reports are appreciated.

Please avoid publishing sensitive vulnerability details before a fix can be prepared.

Read [docs/SECURITY.md](./docs/SECURITY.md) for more information.

---

## 📊 Performance

WhiteLab aims to deliver a smooth collaborative experience while remaining accessible across different devices and environments.

### Performance Goals

| Metric | Target |
|---|---|
| Drawing latency | < 50ms |
| Broadcast latency | < 100ms |
| Concurrent sessions | 1,000+ |
| Initial page load | < 2 seconds |
| Service availability | 99.5% |

These figures represent engineering targets rather than guaranteed benchmarks. Actual performance depends on infrastructure, network conditions, and workload.

### Optimization Strategies

- Efficient canvas rendering
- Throttled drawing and cursor events
- Redis-backed caching
- CDN-based image delivery
- Distributed backend scaling

Community contributions related to performance, accessibility, and resource efficiency are welcome.

See [docs/SCALABILITY.md](./docs/SCALABILITY.md) for scaling considerations.

---

## 🚀 Deployment

WhiteLab's architecture is intended to support different hosting environments, allowing developers to experiment with their own deployments.

### Deployment Options

- **AWS** — ECS, RDS, and ElastiCache
- **Google Cloud** — Cloud Run, Cloud SQL, and Memorystore
- **Heroku** — Application services with database and cache infrastructure
- **Self-Hosted** — Docker or Kubernetes

### Build Docker Images

```bash
docker build -f docker/Dockerfile.client -t whitelab-client .
docker build -f docker/Dockerfile.server -t whitelab-server .
```

Tag and publish the images to your preferred container registry before deploying them to your hosting platform.

```bash
docker tag whitelab-client YOUR_REGISTRY/whitelab-client:latest
docker tag whitelab-server YOUR_REGISTRY/whitelab-server:latest

docker push YOUR_REGISTRY/whitelab-client:latest
docker push YOUR_REGISTRY/whitelab-server:latest
```

Replace `YOUR_REGISTRY` with your container registry namespace.

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for detailed deployment guidance.

---

## 🤝 Contributing

WhiteLab welcomes contributions from everyone, regardless of their experience level.

Open source is about learning together, sharing knowledge, and building something that benefits everyone. Whether this is your first open-source contribution or you've been contributing for years, your involvement is appreciated.

### Ways You Can Contribute

- 🐛 Report bugs and unexpected behavior.
- 💡 Suggest new features and improvements.
- 🎨 Improve the user interface and experience.
- 📚 Improve documentation and educational resources.
- ♿ Help make WhiteLab more accessible.
- ⚡ Improve performance and reliability.
- 🔒 Help improve application security.
- 🧪 Write tests and improve code quality.
- 🌐 Contribute translations and localization.
- 💬 Participate in community discussions.

Every contribution matters, no matter how small.

### Getting Started

1. Fork the repository.
2. Clone your fork locally.
3. Create a branch for your changes.
4. Implement and test your improvements.
5. Commit your changes.
6. Push your branch.
7. Open a Pull Request.

```bash
git checkout -b feature/your-feature

# Make your changes

git add .
git commit -m "Add your feature"
git push origin feature/your-feature
```

See [CONTRIBUTING.md](./docs/CONTRIBUTING.md) for additional contribution guidelines.

### 🌱 New to Open Source?

You don't need to be an experienced developer to contribute.

WhiteLab aims to provide a welcoming environment where people can learn, experiment, ask questions, and make their first open-source contribution.

Feel free to open an issue, suggest an improvement, or explore the codebase at your own pace.

Learning is a journey, and everyone starts somewhere.

### Community Values

We encourage everyone participating in the project to:

- Treat others with kindness and respect.
- Be welcoming toward beginners.
- Share knowledge openly.
- Provide constructive feedback.
- Respect different perspectives.
- Collaborate rather than compete.

Let's build something meaningful together.

---

## 📖 API Documentation

WhiteLab's API provides communication between the frontend application, backend services, and collaborative sessions.

### REST Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/parties/create` | Start a collaborative session |
| POST | `/api/parties/join` | Enter an existing session |
| GET | `/api/parties/:id` | Retrieve session information |
| POST | `/api/files/upload` | Upload media |
| GET | `/health` | Service health status |

### WebSocket Events

| Event | Purpose |
|---|---|
| `party:join` | Connect to a session |
| `drawing:stroke:create` | Add a drawing stroke |
| `drawing:object:update` | Modify a canvas object |
| `presence:cursor:update` | Broadcast cursor movement |
| `sync:request` | Retrieve synchronized canvas state |

For additional information, explore:

- [API Documentation](./docs/API.md)
- [WebSocket Documentation](./docs/WEBSOCKET.md)

Developers are welcome to study these interfaces and use the underlying concepts in their own projects.

---

## 🆘 Troubleshooting

Encountering an issue while running WhiteLab? Here are some common areas to investigate.

### WebSocket Connection Failed

- Review server CORS settings.
- Confirm that the WebSocket service is running on the configured port.
- Ensure local firewall settings allow the connection.
- Verify the frontend socket URL.

### Database Connection Error

- Ensure PostgreSQL is running.
- Confirm that `DATABASE_URL` contains valid credentials.
- Verify database connectivity.
- Apply the required Prisma migrations.

```bash
npx prisma migrate dev
```

### Images Not Loading

- Review object storage credentials.
- Confirm that storage access permissions are configured.
- Verify browser cross-origin policies.
- Inspect network requests for errors.

See [docs/TROUBLESHOOTING.md](./docs/TROUBLESHOOTING.md) for additional guidance.

If you're still experiencing issues, feel free to [open an issue](https://github.com/Js-root/WhiteLab/issues).

Questions from beginners are always welcome.

---

## 📝 License

WhiteLab is an open-source project licensed under the **MIT License**.

You are welcome to use, study, modify, distribute, and build upon this project, subject to the terms of the license.

Whether you're using WhiteLab for educational purposes, personal projects, or as the foundation for something entirely new, the source code is available for you to explore.

See the [LICENSE](./LICENSE) file for the full license terms.

Knowledge grows when it's shared.

---

## 🙏 Acknowledgments

WhiteLab would not be possible without the incredible open-source technologies and communities that make modern software development accessible.

Special thanks to the maintainers and contributors behind:

- [React](https://react.dev/)
- [Fabric.js](https://fabricjs.com/)
- [Socket.IO](https://socket.io/)
- [Prisma](https://www.prisma.io/)
- [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://zustand.docs.pmnd.rs/)
- [PostgreSQL](https://www.postgresql.org/)
- [Redis](https://redis.io/)

And to every developer who shares their knowledge, maintains open-source projects, writes documentation, helps beginners, and contributes to making technology better for everyone.

WhiteLab is a small contribution to that same community. 💙

---

## 💖 Support

If you find WhiteLab useful, consider supporting the project and helping it reach more people.

### Ways to Support WhiteLab

- ⭐ Star this repository.
- 🍴 Fork and experiment with the project.
- 🤝 Contribute improvements.
- 📢 Share WhiteLab with friends and communities.
- 💬 Provide feedback and suggestions.
- 📚 Help others discover and learn from the project.

Your support helps WhiteLab grow and become more useful to everyone.

### Need Help?

- **GitHub Issues:** [Ask a question or report an issue](https://github.com/Js-root/WhiteLab/issues)
- **Documentation:** [Explore the documentation](./docs/)
- **Pull Requests:** [Contribute to WhiteLab](https://github.com/Js-root/WhiteLab/pulls)

Feedback, questions, ideas, and contributions are always appreciated.

---

## 🗺️ Roadmap

WhiteLab is intended to evolve alongside the needs and ideas of its community.

The roadmap represents potential future improvements rather than fixed release commitments.

### Phase 2 — Enhanced Collaboration

- [ ] Voice and video communication through WebRTC
- [ ] Advanced participant permissions
- [ ] Screen sharing
- [ ] Collaboration experience improvements

### Phase 3 — Creative Tools and Accessibility

- [ ] Export support for PNG, PDF, and SVG
- [ ] AI-assisted shape recognition
- [ ] Improved mobile experience
- [ ] Accessibility improvements
- [ ] Additional drawing tools
- [ ] Localization and language support

### Phase 4 — Platform Growth

- [ ] Single Sign-On support
- [ ] Improved self-hosting experience
- [ ] Advanced analytics
- [ ] Integrations with Slack, GitHub, and Jira
- [ ] Custom extensions and community integrations

### Community Suggestions

Have an idea that could make WhiteLab more useful?

Feel free to [suggest a feature](https://github.com/Js-root/WhiteLab/issues).

Community feedback is encouraged to help shape the future of WhiteLab.

---

<div align="center">

# 💙 Built for Everyone.

WhiteLab is a small effort to give back to the community that makes building, learning, and creating possible.

If this project helps even one person learn something new, express an idea, or create something meaningful, it has served its purpose.

### Learn Together. Create Together. Grow Together.

Made with ❤️ for the open-source community.

⭐ **If you find WhiteLab useful, consider giving this repository a star!**

[![GitHub Stars](https://img.shields.io/github/stars/Js-root/WhiteLab?style=social)](https://github.com/Js-root/WhiteLab/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/Js-root/WhiteLab?style=social)](https://github.com/Js-root/WhiteLab/forks)

[🌐 Try WhiteLab](https://white-lab-client.vercel.app/) • [🚀 Get Started](./README_START_HERE.md) • [📚 Documentation](./docs/) • [🤝 Contribute](./docs/CONTRIBUTING.md)

</div>
