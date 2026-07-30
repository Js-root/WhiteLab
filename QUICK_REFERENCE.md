# WhiteLab Architecture - Quick Reference Guide

## Document Map

**Main Document**: `ARCHITECTURE.md` (3,129 lines)
**Summary**: `ARCHITECTURE_SUMMARY.md`
**Quick Ref**: `QUICK_REFERENCE.md` (this file)

---

## Section Quick Links

| Section | Topic | Key Info |
|---------|-------|----------|
| **1** | Project Overview | Vision, goals, target users |
| **2** | Functional Requirements | Features, party system, whiteboard tools |
| **3** | Non-Functional Requirements | Performance, scalability, security targets |
| **4** | High-Level Architecture | System tiers and layers |
| **5** | System Architecture Diagram | Visual component diagram |
| **6** | Frontend Architecture | React structure and responsibilities |
| **7** | Backend Architecture | Express structure and responsibilities |
| **8** | Database Schema | PostgreSQL tables and Prisma schema |
| **9** | Real-Time Architecture | WebSocket flows and sync |
| **10** | Whiteboard Object Model | Drawing object TypeScript types |
| **11** | Party Management Flow | Create/join/leave sequences |
| **12** | Data Flow Diagrams | Drawing, upload, sync flows |
| **13** | Sequence Diagrams | Complete session lifecycle |
| **14** | Folder Structure Overview | Organization principles |
| **15** | Complete Directory Tree | Full file/folder hierarchy |
| **16** | .gitignore | Git ignore rules |
| **17** | README Structure | Documentation template |
| **18** | Technology Stack | Why each technology |
| **19** | Security Architecture | Threat model, layers, validation |
| **20** | Scalability Strategy | Horizontal scaling, capacity |
| **21** | Deployment Architecture | AWS setup, CI/CD |
| **22** | Future Enhancements | Phases 2-4, roadmap |

---

## Core Concepts at a Glance

### Party System
```
User creates party → 6-char code generated → Others join with code
Max 10 members per party → Unique code validation → Party state stored
```

### Drawing Objects
```
9 types: Pen, Eraser, Rectangle, Circle, Triangle, Line, Arrow, Text, Image
Each has: ID, type, owner, position, color, stroke, rotation, scale
Storage: JSONB in PostgreSQL
Sync: Real-time via WebSocket
```

### Real-Time Sync
```
Client draws → Emit event → Server validates → Apply to canonical state
→ Broadcast to room → Redis distributes → Other clients receive
All in <100ms latency
```

### Conflict Resolution
```
Client A & B edit same object simultaneously
Compare timestamps (server authoritative)
Later timestamp wins
Client receives update to sync state
```

### State Management
```
Frontend: Zustand store (drawing, party, selection, tools)
Backend: Canonical state in memory + Redis backup + Database persistence
New users: Receive full board state on join
```

---

## Key Files & Locations

### Frontend Source (`client/src/`)
```
pages/           → HomePage, WhiteboardPage, PartyPages
components/      → UI, Whiteboard, Party components
features/        → Whiteboard & Party modules with hooks
services/        → API, Socket, File services
socket/          → WebSocket handlers
canvas/          → Fabric.js utilities
types/           → TypeScript definitions
```

### Backend Source (`server/src/`)
```
routes/          → API endpoints
controllers/     → Request handlers
services/        → Business logic
socket/          → WebSocket handlers
database/        → DB connection & migrations
validators/      → Input schemas
config/          → Configuration
```

### Configuration
```
.env.example         → Environment template
docker-compose.yml   → Local dev setup
prisma/schema.prisma → Database schema
```

---

## WebSocket Events Reference

### Connection
```
Client → Server: connect, disconnect
Server → Client: connect_acknowledged
```

### Party
```
Client → Server: party:join, party:leave
Server → Client: party:joined, party:member:joined, party:member:left
```

### Drawing
```
Client → Server: drawing:stroke:create, drawing:object:create, 
                 drawing:object:update, drawing:object:delete
Server → Client: drawing:stroke:created, drawing:object:updated, 
                 drawing:object:deleted
```

### Sync
```
Client → Server: sync:request
Server → Client: sync:full_state, sync:acknowledgement
```

### Presence
```
Client → Server: presence:cursor:update, presence:active
Server → Client: presence:cursor:updated, presence:members:list
```

---

## Database Tables Cheat Sheet

### parties
```
id, code (unique), owner_id, max_members, current_members,
status, board_state (JSONB), created_at, updated_at, deleted_at
```

### participants
```
id, party_id, user_id, username, color, cursor_position (JSONB),
joined_at, last_active, is_host
```

### board_objects
```
id, party_id, object_type, data (JSONB), created_by, 
created_at, updated_at, version, is_deleted
```

### images
```
id, party_id, url, storage_key, uploaded_by,
file_size, content_type, created_at
```

### sessions
```
id, party_id, participant_id, socket_id, ip_address,
user_agent, connected_at, disconnected_at, is_active
```

---

## Frontend Folder Structure

```
client/src/
├── pages/                      (5 routes)
├── components/
│   ├── common/                 (UI atoms)
│   ├── whiteboard/             (Canvas UI)
│   └── party/                  (Party UI)
├── features/
│   ├── whiteboard/             (Canvas logic)
│   │   ├── hooks/              (useCanvas, useDrawing, etc.)
│   │   ├── store/              (Zustand store)
│   │   └── types/
│   └── party/                  (Party logic)
│       ├── hooks/
│       ├── store/
│       └── types/
├── hooks/                      (Global hooks)
├── contexts/                   (React contexts)
├── services/                   (API clients)
├── socket/                     (WebSocket)
├── canvas/                     (Fabric.js utils)
├── utils/                      (Helpers)
├── assets/                     (Static files)
├── styles/                     (CSS)
├── types/                      (TS definitions)
└── [App.tsx, main.tsx]
```

---

## Backend Folder Structure

```
server/src/
├── routes/                     (API routes)
├── controllers/                (Request handlers)
├── services/                   (Business logic)
├── repositories/               (Data access)
├── middleware/                 (Express MW)
├── validators/                 (Zod schemas)
├── socket/                     (WebSocket)
│   ├── handlers/               (Event handlers)
│   ├── rooms.ts
│   ├── broadcasting.ts
│   └── sync.ts
├── database/                   (DB setup)
├── models/                     (Data models)
├── config/                     (Configuration)
├── utils/                      (Utilities)
├── types/                      (TS types)
├── constants/                  (Constants)
└── [app.ts, server.ts]
```

---

## Tech Stack One-Liner Summary

```
Frontend: React 18 + TypeScript + Vite + Fabric.js + Tailwind + Zustand + Socket.IO
Backend:  Express + Node.js + TypeScript + Prisma + PostgreSQL + Redis + Socket.IO
DevOps:   Docker + GitHub Actions + AWS + Cloudinary
```

---

## Security Checklist

### Pre-Production
- [ ] HTTPS/TLS enabled
- [ ] CORS configured
- [ ] Rate limiting active
- [ ] Input validation enabled
- [ ] Helmet.js configured
- [ ] Environment variables set
- [ ] Database SSL enabled
- [ ] Redis password set
- [ ] AWS credentials rotated
- [ ] Secrets not in repo

### Monitoring
- [ ] Error logging enabled
- [ ] Performance monitoring
- [ ] Security alerts configured
- [ ] Backup strategy implemented
- [ ] Disaster recovery tested

---

## Performance Targets

```
Drawing latency:    <50ms (client to canvas render)
Broadcast latency:  <100ms (emit to all clients)
Page load:          <2 seconds
Concurrent users:   1000+
Parties:            1000+
Uptime:             99.5%
```

---

## Scaling Path

```
Phase 1: Single instance + Docker Compose
     ↓
Phase 2: Multiple instances + Load balancer
     ↓
Phase 3: Kubernetes cluster + Auto-scaling
     ↓
Phase 4: Multi-region + CDN + Global load balancing
```

---

## Common Commands

### Development
```bash
# Setup
git clone <repo>
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..

# Docker (recommended)
docker-compose up

# Manual
cd client && npm run dev    # Terminal 1
cd server && npm run dev    # Terminal 2
```

### Database
```bash
cd server
npx prisma migrate dev      # Run migrations
npx prisma studio          # Open DB GUI
npm run seed               # Seed data
```

### Testing
```bash
npm run test               # Run tests
npm run test:watch        # Watch mode
npm run coverage          # Coverage report
```

### Deployment
```bash
npm run build             # Build production
docker build -t app .     # Build image
docker push app           # Push to registry
```

---

## TypeScript Types

### Core Drawing Types
```typescript
interface BaseDrawingObject {
  id: string;
  type: ObjectType;
  owner_id: string;
  transform: Transform;
  version: number;
  layer_order: number;
}

interface Transform {
  x, y, width, height, rotation, scale_x, scale_y: number;
}

// Specific types:
PenStroke, EraserStroke, RectangleObject, CircleObject,
TriangleObject, LineObject, ArrowObject, TextObject,
ImageObject, GifObject
```

### Party Types
```typescript
interface Party {
  id: string;
  code: string;
  owner_id: string;
  max_members: number;
  current_members: number;
  board_state: DrawingObject[];
}

interface Participant {
  id: string;
  party_id: string;
  user_id: string;
  username: string;
  color: string;
}
```

---

## Deployment Options

### AWS (Recommended)
```
Frontend: CloudFront + S3
Backend:  ECS + ALB
Database: RDS Multi-AZ
Cache:    ElastiCache
Storage:  S3
```

### GCP
```
Frontend: Cloud Run or Firebase Hosting
Backend:  Cloud Run
Database: Cloud SQL
Cache:    Memorystore
```

### Heroku
```
Frontend: Heroku or Vercel
Backend:  Heroku Dynos
Database: Heroku Postgres
Cache:    Heroku Redis
```

---

## Architecture Decision Records (ADRs)

### Why WebSockets?
✓ Real-time bi-directional communication
✓ Low latency
✓ Efficient for frequent updates
✓ Socket.IO provides reliability & fallbacks

### Why Redis?
✓ Session storage
✓ Pub/Sub for multi-server messaging
✓ Socket.IO adapter for scaling
✓ High performance caching

### Why Prisma?
✓ Type-safe database client
✓ Auto-generated from schema
✓ Excellent migrations
✓ Strong TypeScript support

### Why Fabric.js?
✓ Rich drawing capabilities
✓ Object management (selection, transform)
✓ Layer support
✓ Event system
✓ Mature and well-documented

---

## Future Roadmap Summary

### Q3 2024 (Phase 2)
- Voice/Video (WebRTC)
- Permissions system
- Screen sharing

### Q4 2024 (Phase 3)
- Export (PNG/PDF/SVG)
- AI shape recognition
- Mobile apps

### 2025 (Phase 4)
- Enterprise SSO
- Self-hosted option
- Advanced analytics
- Integrations (Slack, GitHub, Jira)

---

## Troubleshooting Quick Guide

### WebSocket Connection Failed
→ Check CORS, verify socket port, check firewall

### Database Connection Error
→ Verify PostgreSQL running, check DATABASE_URL, run migrations

### Images Not Loading
→ Check AWS S3 credentials, verify bucket, check CORS

### Performance Slow
→ Check Redis status, enable caching, optimize queries, check network

### High Memory Usage
→ Check for memory leaks, optimize state management, implement pagination

---

## Important Endpoints

### REST API
```
POST   /api/parties/create          Create party
POST   /api/parties/join            Join party
GET    /api/parties/:id             Get details
POST   /api/files/upload            Upload file
GET    /health                      Health check
```

### WebSocket
```
ws://localhost:3001/socket.io
(Connect, then emit events)
```

---

## Environment Variables

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3001
```

### Backend (.env.local)
```
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
NODE_ENV=development
PORT=3000
SOCKET_PORT=3001
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
```

---

## File Size Reference

| Component | Estimated Size |
|-----------|---|
| React Bundle | 150-200 KB |
| Canvas Library | 50-100 KB |
| CSS Framework | 20-30 KB |
| Total Frontend | 250-350 KB |
| Backend Binary | 30-50 MB (after node_modules) |
| Docker Image | 200-300 MB |

---

## Additional Resources

📚 **Main Architecture Document**: `ARCHITECTURE.md`
📊 **Summary**: `ARCHITECTURE_SUMMARY.md`
🚀 **Quick Reference**: This file

**External Documentation**:
- [Socket.IO Docs](https://socket.io/docs/)
- [Fabric.js Docs](http://fabricjs.com/docs/)
- [Prisma Docs](https://www.prisma.io/docs/)
- [React Docs](https://react.dev/)
- [Express Docs](https://expressjs.com/)

---

## Contact & Support

**Questions about the architecture?** Refer to the specific section in `ARCHITECTURE.md`
**Need more details?** Check `ARCHITECTURE_SUMMARY.md`
**Implementation help?** See the appropriate folder section in Section 15

---

**Last Updated**: 2024
**Architecture Version**: 1.0
**Status**: Ready for Implementation ✅

---

**Quick Navigation**:
- [Main Document](./ARCHITECTURE.md) - Full 3,129 lines
- [Summary](./ARCHITECTURE_SUMMARY.md) - Overview & checklist
- [This File](./QUICK_REFERENCE.md) - Quick lookup guide
