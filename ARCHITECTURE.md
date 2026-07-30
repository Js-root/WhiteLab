# WhiteLab: Complete Software Architecture Document

## 1. Project Overview

**WhiteLab** is a real-time collaborative whiteboard platform enabling multiple users to draw, create, and collaborate simultaneously within private collaboration parties.

### Core Vision
- **Real-time collaboration** with instant synchronization across all participants
- **Scalable architecture** supporting 1000+ concurrent parties
- **Infinite canvas** with rich drawing tools and multimedia support
- **Seamless user experience** with minimal latency and conflict-free drawing

### Target Users
- Remote teams requiring real-time whiteboarding
- Educational institutions for interactive learning
- Design and brainstorming teams
- Architects and engineers for collaborative sketching

---

## 2. Functional Requirements

### 2.1 Party Management System

| Requirement | Description |
|---|---|
| **Create Party** | Users can create a new collaboration party with a unique 6-char code (alphanumeric) |
| **Join Party** | Users enter 6-char code to join existing party (if not full) |
| **Party Capacity** | Host specifies max participants (1-10 members) |
| **Party Validation** | Reject invalid codes or full parties with appropriate messaging |
| **Party Persistence** | Store party metadata: ID, code, owner, members, creation time, board state |
| **Leave Party** | Users can exit; party deletion when all users leave |

### 2.2 Whiteboard Drawing System

| Feature | Scope |
|---|---|
| **Drawing Tools** | Pen, Eraser, Shapes (Rectangle, Circle, Triangle), Line, Arrow, Text |
| **Editing** | Undo, Redo, Select, Delete, Copy/Paste |
| **Canvas Control** | Infinite canvas, Zoom, Pan |
| **Media** | Image upload, GIF integration, Copy/Paste images |
| **Collaboration** | Live cursor tracking, Real-time synchronization |
| **Visual Feedback** | Color selection, Stroke width, Fill colors, Layer management |

### 2.3 Real-Time Synchronization

| Requirement | Details |
|---|---|
| **Instant Updates** | All users see drawings in <100ms latency |
| **State Consistency** | New joiners receive complete board state |
| **Conflict Resolution** | Operational Transformation (OT) or CRDT approach |
| **Presence Awareness** | Live cursor positions and user indicators |
| **Connection Resilience** | Auto-reconnect on network loss |

---

## 3. Non-Functional Requirements

| Category | Requirement | Target |
|---|---|---|
| **Performance** | Drawing latency | <50ms |
| **Performance** | Broadcast latency | <100ms |
| **Scalability** | Concurrent users | 1000+ |
| **Scalability** | Parties per instance | 50+ |
| **Availability** | Uptime | 99.5% |
| **Reliability** | Message delivery | At-least-once |
| **Maintainability** | Code coverage | >80% |
| **Accessibility** | WCAG compliance | Level AA |
| **Security** | Data encryption | TLS 1.3+ |
| **Responsiveness** | Supported devices | Desktop, Tablet, Mobile |

---

## 4. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT TIER                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  React SPA (Vite) + Canvas Library (Fabric.js)      │  │
│  │  - Canvas Rendering                                  │  │
│  │  - User Input Handling                               │  │
│  │  - Local State Management (Zustand/Redux)            │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         WebSocket Client (Socket.IO)                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                    NETWORK TIER                              │
│         TLS 1.3 Encrypted WebSocket Connections             │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   APPLICATION TIER                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Node.js + Express Server (Multiple Instances)      │  │
│  │  - Socket.IO Gateway                                 │  │
│  │  - Room Management                                   │  │
│  │  - Business Logic Layer                              │  │
│  │  - Party Service                                     │  │
│  │  - Whiteboard Service                                │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Redis (Session & Message Bus)                       │  │
│  │  - Socket adapter for horizontal scaling             │  │
│  │  - Session storage                                   │  │
│  │  - Real-time events distribution                     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   PERSISTENCE TIER                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  PostgreSQL Database                                 │  │
│  │  - Party data                                        │  │
│  │  - User sessions                                     │  │
│  │  - Board history (optional)                          │  │
│  │  - Board objects                                     │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  AWS S3 / Cloudinary                                 │  │
│  │  - Image storage                                     │  │
│  │  - GIF assets                                        │  │
│  │  - Exported boards (PNG/PDF)                         │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. System Architecture Diagram (Mermaid)

```mermaid
graph TB
    subgraph Client["🖥️ Client Tier"]
        UI["React UI"]
        Canvas["Fabric.js Canvas"]
        Store["Zustand Store"]
        Socket["Socket.IO Client"]
    end
    
    subgraph Network["🌐 Network"]
        TLS["WebSocket with TLS 1.3"]
    end
    
    subgraph Server["🔧 Application Tier"]
        Gateway["Socket.IO Gateway"]
        Rooms["Room Manager"]
        PartyService["Party Service"]
        WhiteboardService["Whiteboard Service"]
        Validator["Input Validator"]
    end
    
    subgraph Cache["💾 Cache & Events"]
        Redis["Redis"]
        Adapter["Socket.IO Redis Adapter"]
    end
    
    subgraph Database["🗄️ Persistence"]
        PostgreSQL["PostgreSQL"]
        S3["AWS S3 / Cloudinary"]
    end
    
    UI -->|Draw Events| Socket
    Canvas -->|Render| UI
    Store -->|Update| Canvas
    Socket -->|Send| TLS
    TLS -->|Receive| Gateway
    
    Gateway -->|Parse| Validator
    Validator -->|Route| Rooms
    Rooms -->|Dispatch| PartyService
    Rooms -->|Dispatch| WhiteboardService
    
    PartyService -->|Read/Write| PostgreSQL
    WhiteboardService -->|Read/Write| PostgreSQL
    WhiteboardService -->|Store| S3
    
    Rooms -->|Broadcast| Adapter
    Adapter -->|Distribute| Redis
    Redis -->|Emit| Socket
    
    Socket -->|Update| Store
```

---

## 6. Frontend Architecture

### 6.1 Technology Stack
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite (for fast HMR and optimized builds)
- **Canvas Library**: Fabric.js (for rich drawing capabilities)
- **State Management**: Zustand or Redux Toolkit
- **Styling**: Tailwind CSS + CSS-in-JS
- **HTTP Client**: Axios
- **Real-Time**: Socket.IO Client
- **Testing**: Vitest + React Testing Library

### 6.2 Folder Structure

```
client/
├── src/
│   ├── pages/                    # Page components (routing)
│   │   ├── HomePage.tsx
│   │   ├── CreatePartyPage.tsx
│   │   ├── JoinPartyPage.tsx
│   │   ├── WhiteboardPage.tsx
│   │   └── NotFoundPage.tsx
│   │
│   ├── components/               # Reusable UI components
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Loading.tsx
│   │   │
│   │   ├── whiteboard/           # Whiteboard-specific UI
│   │   │   ├── Canvas.tsx
│   │   │   ├── Toolbar.tsx
│   │   │   ├── ColorPicker.tsx
│   │   │   ├── LayerPanel.tsx
│   │   │   ├── CursorTracker.tsx
│   │   │   └── ParticipantList.tsx
│   │   │
│   │   └── party/                # Party management UI
│   │       ├── PartyForm.tsx
│   │       ├── PartyInfo.tsx
│   │       └── JoinForm.tsx
│   │
│   ├── features/                 # Feature-specific business logic
│   │   ├── whiteboard/
│   │   │   ├── hooks/
│   │   │   │   ├── useCanvas.ts
│   │   │   │   ├── useDrawing.ts
│   │   │   │   ├── useSync.ts
│   │   │   │   └── useZoom.ts
│   │   │   ├── store/
│   │   │   │   ├── whiteboardStore.ts
│   │   │   │   └── drawingHistoryStore.ts
│   │   │   └── types/
│   │   │       └── whiteboard.types.ts
│   │   │
│   │   └── party/
│   │       ├── hooks/
│   │       │   ├── usePartyCreation.ts
│   │       │   └── usePartyJoin.ts
│   │       ├── store/
│   │       │   └── partyStore.ts
│   │       └── types/
│   │           └── party.types.ts
│   │
│   ├── hooks/                    # Global custom hooks
│   │   ├── useSocket.ts
│   │   ├── useAuth.ts
│   │   ├── useLocalStorage.ts
│   │   └── useMediaQuery.ts
│   │
│   ├── contexts/                 # React contexts (if used)
│   │   ├── SocketContext.tsx
│   │   └── PartyContext.tsx
│   │
│   ├── services/                 # API & external service integration
│   │   ├── api.ts               # HTTP client configuration
│   │   ├── partyService.ts
│   │   ├── whiteboardService.ts
│   │   ├── fileUploadService.ts
│   │   └── storageService.ts
│   │
│   ├── socket/                   # Real-time communication
│   │   ├── socketClient.ts       # Socket.IO initialization
│   │   ├── listeners.ts          # Event listeners
│   │   ├── emitters.ts           # Event emitters
│   │   ├── events.ts             # Event type definitions
│   │   └── reconnection.ts       # Reconnection logic
│   │
│   ├── canvas/                   # Canvas utilities
│   │   ├── canvasManager.ts      # Fabric.js wrapper
│   │   ├── drawingEngine.ts      # Drawing logic
│   │   ├── selectionEngine.ts    # Selection & manipulation
│   │   ├── layers.ts             # Layer management
│   │   └── rendering.ts          # Render optimization
│   │
│   ├── utils/                    # Utility functions
│   │   ├── validators.ts
│   │   ├── formatters.ts
│   │   ├── generators.ts
│   │   ├── debounce.ts
│   │   ├── throttle.ts
│   │   ├── colors.ts
│   │   └── math.ts
│   │
│   ├── assets/                   # Static assets
│   │   ├── icons/
│   │   ├── images/
│   │   ├── fonts/
│   │   └── cursors/
│   │
│   ├── styles/                   # Global styles
│   │   ├── globals.css
│   │   ├── tailwind.config.ts
│   │   └── theme.ts
│   │
│   ├── types/                    # TypeScript type definitions
│   │   ├── index.ts
│   │   ├── board.types.ts
│   │   ├── user.types.ts
│   │   ├── drawing.types.ts
│   │   └── api.types.ts
│   │
│   ├── App.tsx                   # Root component
│   ├── main.tsx                  # Entry point
│   └── vite-env.d.ts             # Vite type definitions
│
├── public/                       # Static public assets
├── tests/                        # Test files
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── .env.example
└── package.json
```

### 6.3 Key Responsibilities

| Folder | Responsibility |
|--------|---|
| **pages/** | Top-level page routing and layout composition |
| **components/** | Reusable UI components (atomic design) |
| **features/** | Feature-specific logic, hooks, and state |
| **hooks/** | Custom React hooks (global utilities) |
| **contexts/** | React context for global state (if needed) |
| **services/** | API calls, external integrations, business logic |
| **socket/** | Socket.IO client setup, event handling |
| **canvas/** | Fabric.js wrapper and canvas utilities |
| **utils/** | Pure utility functions |
| **assets/** | Images, icons, fonts |
| **styles/** | Global CSS and theme configuration |
| **types/** | TypeScript type definitions |

### 6.4 Data Flow

```mermaid
graph LR
    User["👤 User Action"]
    Component["Component"]
    Hook["Custom Hook"]
    Store["Zustand Store"]
    Socket["Socket Emitter"]
    Canvas["Canvas Render"]
    
    User -->|Input| Component
    Component -->|useState/Hook| Hook
    Hook -->|Update| Store
    Store -->|Emit| Socket
    Store -->|Subscribe| Canvas
    Canvas -->|Visual Update| Component
```

---

## 7. Backend Architecture

### 7.1 Technology Stack
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Real-Time**: Socket.IO
- **Database ORM**: Prisma
- **Validation**: Zod or Joi
- **Authentication**: JWT (optional)
- **Caching**: Redis
- **Logging**: Winston or Pino
- **Testing**: Jest + Supertest

### 7.2 Folder Structure

```
server/
├── src/
│   ├── routes/                  # API route definitions
│   │   ├── index.ts
│   │   ├── parties.routes.ts
│   │   ├── health.routes.ts
│   │   └── files.routes.ts
│   │
│   ├── controllers/             # Request handlers
│   │   ├── partyController.ts
│   │   ├── healthController.ts
│   │   └── fileController.ts
│   │
│   ├── services/                # Business logic
│   │   ├── partyService.ts
│   │   ├── whiteboardService.ts
│   │   ├── fileUploadService.ts
│   │   └── cacheService.ts
│   │
│   ├── repositories/            # Database access layer
│   │   ├── partyRepository.ts
│   │   ├── boardObjectRepository.ts
│   │   ├── userRepository.ts
│   │   └── imageRepository.ts
│   │
│   ├── middleware/              # Express middleware
│   │   ├── errorHandler.ts
│   │   ├── logger.ts
│   │   ├── cors.ts
│   │   ├── rateLimiter.ts
│   │   ├── validator.ts
│   │   ├── helmet.ts
│   │   └── authentication.ts
│   │
│   ├── validators/              # Input validation schemas
│   │   ├── partyValidator.ts
│   │   ├── drawingValidator.ts
│   │   ├── fileValidator.ts
│   │   └── index.ts
│   │
│   ├── socket/                  # WebSocket handling
│   │   ├── socketSetup.ts       # Socket.IO initialization
│   │   ├── handlers/
│   │   │   ├── connectionHandler.ts
│   │   │   ├── drawingHandler.ts
│   │   │   ├── partyHandler.ts
│   │   │   └── disconnectionHandler.ts
│   │   ├── events.ts            # Event type definitions
│   │   ├── rooms.ts             # Room management
│   │   ├── broadcasting.ts      # Broadcast utilities
│   │   └── sync.ts              # State synchronization
│   │
│   ├── database/                # Database setup
│   │   ├── connection.ts
│   │   ├── migrations.ts
│   │   └── seed.ts
│   │
│   ├── models/                  # Data models (if not using Prisma)
│   │   ├── Party.ts
│   │   ├── BoardObject.ts
│   │   ├── User.ts
│   │   └── Image.ts
│   │
│   ├── config/                  # Configuration
│   │   ├── environment.ts
│   │   ├── database.ts
│   │   ├── redis.ts
│   │   ├── aws.ts
│   │   └── socket.ts
│   │
│   ├── utils/                   # Utility functions
│   │   ├── logger.ts
│   │   ├── codeGenerator.ts
│   │   ├── errors.ts
│   │   ├── validators.ts
│   │   ├── jwt.ts
│   │   └── transformers.ts
│   │
│   ├── types/                   # TypeScript types
│   │   ├── index.ts
│   │   ├── express.d.ts
│   │   ├── socket.d.ts
│   │   ├── models.ts
│   │   ├── api.ts
│   │   └── events.ts
│   │
│   ├── constants/               # Constants
│   │   ├── errorMessages.ts
│   │   ├── eventNames.ts
│   │   └── config.ts
│   │
│   ├── app.ts                   # Express app setup
│   └── server.ts                # Server entry point
│
├── prisma/
│   ├── schema.prisma            # Database schema
│   └── migrations/              # Database migrations
│
├── tests/                       # Test files
│   ├── unit/
│   ├── integration/
│   └── socket/
│
├── .env.example
├── tsconfig.json
├── jest.config.js
├── package.json
└── README.md
```

### 7.3 Key Responsibilities

| Folder | Responsibility |
|--------|---|
| **routes/** | HTTP route definitions and mapping |
| **controllers/** | Request/response handling |
| **services/** | Core business logic and orchestration |
| **repositories/** | Database query abstraction |
| **middleware/** | Express middleware (logging, validation, errors) |
| **validators/** | Input validation schemas |
| **socket/** | WebSocket event handling and room management |
| **database/** | Database connection and migrations |
| **models/** | Data model definitions |
| **config/** | Configuration management |
| **utils/** | Utility functions and helpers |
| **types/** | TypeScript type definitions |
| **constants/** | Application constants |

### 7.4 Request/Response Flow

```mermaid
graph LR
    Request["HTTP/WS Request"]
    Middleware["Middleware Stack"]
    Router["Router"]
    Controller["Controller"]
    Service["Service"]
    Repository["Repository"]
    Database["Database"]
    Cache["Redis Cache"]
    
    Request -->|Process| Middleware
    Middleware -->|Route| Router
    Router -->|Handle| Controller
    Controller -->|Call| Service
    Service -->|Query/Check| Cache
    Service -->|CRUD| Repository
    Repository -->|SQL| Database
    Database -->|Result| Repository
    Repository -->|Data| Service
    Service -->|Response| Controller
    Controller -->|JSON| Request
```

---

## 8. Database Schema

### 8.1 PostgreSQL Schema Design

```sql
-- Party Table
CREATE TABLE parties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(6) UNIQUE NOT NULL,
  owner_id UUID NOT NULL,
  max_members INTEGER NOT NULL CHECK (max_members >= 1 AND max_members <= 10),
  current_members INTEGER DEFAULT 1,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  board_state JSONB,
  is_archived BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMP
);

-- Users/Participants Table
CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  party_id UUID NOT NULL REFERENCES parties(id) ON DELETE CASCADE,
  user_id VARCHAR(255) NOT NULL,
  username VARCHAR(255) NOT NULL,
  color VARCHAR(7),
  cursor_position JSONB,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_host BOOLEAN DEFAULT FALSE
);

-- Board Objects Table
CREATE TABLE board_objects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  party_id UUID NOT NULL REFERENCES parties(id) ON DELETE CASCADE,
  object_type VARCHAR(50) NOT NULL,
  data JSONB NOT NULL,
  created_by UUID NOT NULL REFERENCES participants(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  version INTEGER DEFAULT 1,
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Images Table
CREATE TABLE images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  party_id UUID NOT NULL REFERENCES parties(id) ON DELETE CASCADE,
  url VARCHAR(2048) NOT NULL,
  storage_key VARCHAR(500),
  uploaded_by UUID NOT NULL REFERENCES participants(id) ON DELETE SET NULL,
  file_size INTEGER,
  content_type VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Board History Table (optional)
CREATE TABLE board_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  party_id UUID NOT NULL REFERENCES parties(id) ON DELETE CASCADE,
  change_type VARCHAR(50),
  change_data JSONB,
  changed_by UUID REFERENCES participants(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sessions Table (optional)
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  party_id UUID NOT NULL REFERENCES parties(id) ON DELETE CASCADE,
  participant_id UUID NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  socket_id VARCHAR(255),
  ip_address INET,
  user_agent TEXT,
  connected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  disconnected_at TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE
);

-- Indexes
CREATE INDEX idx_parties_code ON parties(code);
CREATE INDEX idx_parties_owner_id ON parties(owner_id);
CREATE INDEX idx_parties_created_at ON parties(created_at);
CREATE INDEX idx_participants_party_id ON participants(party_id);
CREATE INDEX idx_board_objects_party_id ON board_objects(party_id);
CREATE INDEX idx_board_objects_created_by ON board_objects(created_by);
CREATE INDEX idx_images_party_id ON images(party_id);
CREATE INDEX idx_board_history_party_id ON board_history(party_id);
CREATE INDEX idx_sessions_party_id ON sessions(party_id);
```

### 8.2 Prisma Schema

```prisma
// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Party {
  id              String        @id @default(cuid())
  code            String        @unique @db.VarChar(6)
  owner_id        String
  max_members     Int           @db.SmallInt
  current_members Int           @default(1)
  status          String        @default("active")
  board_state     Json?
  is_archived     Boolean       @default(false)
  created_at      DateTime      @default(now())
  updated_at      DateTime      @updatedAt
  deleted_at      DateTime?
  
  participants    Participant[]
  board_objects   BoardObject[]
  images          Image[]
  board_history   BoardHistory[]
  sessions        Session[]
  
  @@index([code])
  @@index([owner_id])
  @@index([created_at])
}

model Participant {
  id              String        @id @default(cuid())
  party_id        String
  party           Party         @relation(fields: [party_id], references: [id], onDelete: Cascade)
  user_id         String
  username        String
  color           String?
  cursor_position Json?
  joined_at       DateTime      @default(now())
  last_active     DateTime      @default(now())
  is_host         Boolean       @default(false)
  
  board_objects   BoardObject[]
  images          Image[]
  sessions        Session[]
  
  @@index([party_id])
  @@index([user_id])
}

model BoardObject {
  id              String        @id @default(cuid())
  party_id        String
  party           Party         @relation(fields: [party_id], references: [id], onDelete: Cascade)
  object_type     String
  data            Json
  created_by      String
  created_at      DateTime      @default(now())
  updated_at      DateTime      @updatedAt
  version         Int           @default(1)
  is_deleted      Boolean       @default(false)
  
  @@index([party_id])
  @@index([created_by])
}

model Image {
  id              String        @id @default(cuid())
  party_id        String
  party           Party         @relation(fields: [party_id], references: [id], onDelete: Cascade)
  url             String
  storage_key     String?
  uploaded_by     String
  file_size       Int?
  content_type    String?
  created_at      DateTime      @default(now())
  
  @@index([party_id])
}

model BoardHistory {
  id              String        @id @default(cuid())
  party_id        String
  party           Party         @relation(fields: [party_id], references: [id], onDelete: Cascade)
  change_type     String
  change_data     Json
  changed_by      String?
  created_at      DateTime      @default(now())
  
  @@index([party_id])
}

model Session {
  id              String        @id @default(cuid())
  party_id        String
  party           Party         @relation(fields: [party_id], references: [id], onDelete: Cascade)
  participant_id  String
  participant     Participant   @relation(fields: [participant_id], references: [id], onDelete: Cascade)
  socket_id       String?
  ip_address      String?
  user_agent      String?
  connected_at    DateTime      @default(now())
  disconnected_at DateTime?
  is_active       Boolean       @default(true)
  
  @@index([party_id])
}
```

### 8.3 Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| **UUID for IDs** | Globally unique, privacy-preserving, scalable |
| **JSONB for dynamic data** | Flexible schema for various drawing objects |
| **Soft deletes** | Preserve historical data and enable recovery |
| **Indexes on foreign keys** | Fast lookups and JOIN operations |
| **Board history table** | Audit trail and potential undo/replay features |
| **Separation of Users and Participants** | Users are global; Participants are per-party |

---

## 9. Real-Time Communication Architecture

### 9.1 WebSocket Flow Diagram

```mermaid
graph TD
    Client1["Client 1"]
    Client2["Client 2"]
    Client3["Client 3"]
    
    Gateway["Socket.IO Gateway<br/>(Port 3001)"]
    
    Room["Room Manager<br/>(party-{id})"]
    
    Adapter["Socket.IO Redis Adapter<br/>(Message Bus)"]
    
    Redis["Redis<br/>(Pub/Sub)"]
    
    Client1 -->|Connect| Gateway
    Client2 -->|Connect| Gateway
    Client3 -->|Connect| Gateway
    
    Gateway -->|Join Room| Room
    Room -->|Subscribe| Adapter
    
    Client1 -->|Emit: draw_stroke| Room
    Room -->|Broadcast| Adapter
    Adapter -->|Publish| Redis
    Redis -->|Subscribe| Adapter
    Adapter -->|to room| Room
    Room -->|to Client 2 & 3| Client2
    Room -->|to Client 2 & 3| Client3
    
    Client1 -.->|Receive: draw_stroke| Client1
    Client2 -.->|Receive: draw_stroke| Client2
    Client3 -.->|Receive: draw_stroke| Client3
```

### 9.2 Event Architecture

#### Client to Server Events

```typescript
// Connection Events
'connect'                      // WebSocket connection established
'disconnect'                   // WebSocket disconnected

// Party Events
'party:join'                   // Join a party
'party:leave'                  // Leave a party
'party:info:request'           // Request party state

// Drawing Events
'drawing:stroke:create'        // Pen stroke added
'drawing:stroke:update'        // Pen stroke modified
'drawing:object:create'        // Shape/object added
'drawing:object:update'        // Object modified (moved, resized, etc.)
'drawing:object:delete'        // Object deleted
'drawing:object:select'        // Object selected

// Tool Events
'tool:change'                  // Tool changed
'tool:color:change'            // Color changed
'tool:size:change'             // Brush size changed

// Canvas Events
'canvas:zoom'                  // Zoom level changed
'canvas:pan'                   // Canvas panned
'canvas:undo'                  // Undo action
'canvas:redo'                  // Redo action

// Presence Events
'presence:cursor:update'       // Cursor position updated
'presence:active'              // User active

// Media Events
'media:image:upload'           // Image uploaded
'media:gif:embed'              // GIF embedded
'media:copy:paste'             // Image copy-pasted

// Sync Events
'sync:request'                 // Request full board state
'sync:response'                // Server sends full state
```

#### Server to Client Events

```typescript
// Connection Response
'connect_acknowledged'         // Connection confirmed

// Party Events
'party:joined'                 // Successfully joined
'party:member:joined'          // Another member joined
'party:member:left'            // Member left
'party:state:full'             // Full party state

// Drawing Events (broadcast)
'drawing:stroke:created'       // New stroke from other user
'drawing:stroke:updated'       // Stroke updated by other user
'drawing:object:created'       // New object added
'drawing:object:updated'       // Object updated
'drawing:object:deleted'       // Object deleted

// Presence Events
'presence:cursor:updated'      // Cursor position of other user
'presence:members:list'        // List of active members

// Error Events
'error:invalid_code'           // Invalid party code
'error:party_full'             // Party at max capacity
'error:unauthorized'           // Unauthorized action
'error:rate_limited'           // Rate limit exceeded

// Sync Events
'sync:full_state'              // Complete board state
'sync:acknowledgement'         // ACK for sent event
```

### 9.3 Connection & Room Management

#### Connection Flow

```
1. Client initiates WebSocket connection
   ↓
2. Socket.IO Gateway accepts connection
   ↓
3. Client sends 'party:join' event with code
   ↓
4. Server validates party code
   ↓
5. If valid:
   - Create/update Participant record
   - Join Socket.IO room (party-{id})
   - Subscribe to Redis channel
   - Send 'party:joined' event
   - Broadcast 'party:member:joined' to room
   ↓
6. New user receives full board state via 'sync:full_state'
   ↓
7. All other users notified via 'presence:members:list'
```

#### Room Join Sequence

```mermaid
sequenceDiagram
    participant Client as Client
    participant Gateway as Socket Gateway
    participant Service as Party Service
    participant DB as Database
    participant Room as Room Manager
    participant Redis as Redis
    participant OtherClients as Other Clients

    Client->>Gateway: connect(token)
    Gateway->>Gateway: authenticate
    Client->>Gateway: emit party:join(code)
    Gateway->>Service: validate party(code)
    Service->>DB: find party by code
    DB-->>Service: party data
    Service->>Service: check capacity
    
    alt Party valid & not full
        Service->>DB: create participant record
        Service->>Room: add to room
        Room->>Redis: subscribe to channel
        Gateway->>Client: emit party:joined
        Room->>Redis: publish member_joined event
        Redis->>OtherClients: broadcast member_joined
        Service->>DB: query full board state
        DB-->>Service: all board objects
        Gateway->>Client: emit sync:full_state
        Gateway->>Client: emit presence:members:list
    else Party invalid or full
        Gateway->>Client: emit error:invalid_code or error:party_full
    end
```

#### Disconnection & Reconnection

```
Normal Disconnect:
1. Client sends 'disconnect' or closes connection
2. Socket.IO Gateway detects disconnection
3. Leave party room
4. Update participant status
5. Broadcast 'party:member:left'
6. Delete session after grace period (5-10s)

Reconnection:
1. Client attempts to reconnect with same session token
2. Gateway validates token
3. Restore previous room membership
4. Sync any missed events from buffer
5. Restore cursor and presence state
```

### 9.4 Broadcasting Strategy

```
Single Room Broadcast:
Client A emits event → Socket.IO broadcasts to room → All clients in room receive

Multiple Rooms (Horizontal Scaling):
Server 1 Room 1:
  ├─ Client A
  ├─ Client B

Server 2 Room 2:
  ├─ Client C
  └─ Client D

When Client A emits:
  1. Server 1 broadcasts locally (B receives)
  2. Server 1 publishes to Redis
  3. Redis Adapter distributes to Server 2
  4. Server 2 broadcasts locally (C, D receive)
  5. All clients see the event uniformly
```

### 9.5 State Synchronization

#### Conflict Resolution Strategy

**Approach: Last-Write-Wins with Vector Clocks**

```
Each drawing operation includes:
{
  id: UUID,
  operation: 'create' | 'update' | 'delete',
  object_id: UUID,
  timestamp: milliseconds,
  client_id: socket_id,
  version: number,
  data: {...}
}

Conflict Detection:
- If two clients modify same object simultaneously
- Compare timestamps (server time authoritative)
- Later timestamp wins
- Loser's client notified to update local state
- Full state sync requested if needed
```

#### State Consistency

```
Server-Side State Management:
1. Maintain canonical board state in memory (with Redis backup)
2. For each drawing operation:
   - Validate operation
   - Apply to canonical state
   - Assign server timestamp
   - Increment version
   - Broadcast to room
   - Persist to database (async)

Client-Side State Management:
1. Optimistic updates (instant local feedback)
2. Receive confirmation from server
3. If mismatch detected:
   - Request full sync
   - Merge server state with local changes
   - Resolve conflicts using version numbers
```

---

## 10. Whiteboard Object Model

### 10.1 Drawing Object Types

Each drawable element on the canvas is represented with the following structure:

```typescript
// Base Object Model
interface BaseDrawingObject {
  id: string;                    // UUID
  type: ObjectType;              // pen | eraser | rectangle | circle | triangle | line | arrow | text | image | gif
  owner_id: string;              // Participant UUID
  created_at: number;            // Timestamp
  updated_at: number;            // Timestamp
  version: number;               // For conflict resolution
  layer_order: number;           // Z-index (stacking order)
  is_locked: boolean;            // Prevent accidental editing
  is_selected: boolean;          // Current selection state
  transform: Transform;          // Position, rotation, scale
}

interface Transform {
  x: number;                     // X position (px)
  y: number;                     // Y position (px)
  width: number;                 // Width (px)
  height: number;                // Height (px)
  rotation: number;              // Rotation angle (degrees: 0-360)
  scale_x: number;               // Horizontal scale (1.0 = 100%)
  scale_y: number;               // Vertical scale (1.0 = 100%)
}

// Pen Stroke Object
interface PenStroke extends BaseDrawingObject {
  type: 'pen';
  points: Point[];               // Array of (x, y) coordinates
  color: string;                 // Hex color: #RRGGBB
  stroke_width: number;          // Pixels (1-50)
  opacity: number;               // 0.0 - 1.0
  stroke_style: 'solid' | 'dashed' | 'dotted';
  smooth_level: number;          // Curve smoothing (0-1)
}

interface Point {
  x: number;
  y: number;
  pressure?: number;             // For pressure-sensitive input (0-1)
  timestamp?: number;            // For playback
}

// Eraser Object (treated as inverse stroke)
interface EraserStroke extends BaseDrawingObject {
  type: 'eraser';
  points: Point[];
  eraser_size: number;           // Pixels (5-100)
  affected_objects: string[];    // IDs of objects erased
}

// Rectangle Object
interface RectangleObject extends BaseDrawingObject {
  type: 'rectangle';
  fill_color: string;            // Hex color
  stroke_color: string;          // Hex color
  stroke_width: number;          // Pixels
  fill_opacity: number;          // 0.0 - 1.0
  stroke_opacity: number;        // 0.0 - 1.0
  corner_radius: number;         // For rounded corners (px)
}

// Circle Object
interface CircleObject extends BaseDrawingObject {
  type: 'circle';
  fill_color: string;
  stroke_color: string;
  stroke_width: number;
  fill_opacity: number;
  stroke_opacity: number;
  radius: number;                // Radius (px)
}

// Triangle Object
interface TriangleObject extends BaseDrawingObject {
  type: 'triangle';
  points: [Point, Point, Point]; // Three corner points
  fill_color: string;
  stroke_color: string;
  stroke_width: number;
  fill_opacity: number;
  stroke_opacity: number;
}

// Line Object
interface LineObject extends BaseDrawingObject {
  type: 'line';
  start_point: Point;
  end_point: Point;
  color: string;
  stroke_width: number;
  stroke_style: 'solid' | 'dashed' | 'dotted';
}

// Arrow Object
interface ArrowObject extends BaseDrawingObject {
  type: 'arrow';
  start_point: Point;
  end_point: Point;
  color: string;
  stroke_width: number;
  arrow_head: 'single' | 'double' | 'none';
  arrow_head_size: number;
}

// Text Object
interface TextObject extends BaseDrawingObject {
  type: 'text';
  text_content: string;
  font_family: string;           // 'Arial', 'Times New Roman', etc.
  font_size: number;             // Pixels
  font_weight: 'normal' | 'bold' | 'italic';
  text_color: string;            // Hex color
  text_align: 'left' | 'center' | 'right';
  line_height: number;           // Multiplier (1.0 = normal)
  background_color?: string;
  background_opacity?: number;
  max_width?: number;            // Text wrapping width
}

// Image Object
interface ImageObject extends BaseDrawingObject {
  type: 'image';
  image_url: string;             // S3/Cloudinary URL
  storage_key: string;           // Reference to Images table
  original_width: number;
  original_height: number;
  aspect_ratio: number;
  file_size: number;
  mime_type: string;
  filters?: ImageFilters;
}

interface ImageFilters {
  brightness: number;            // -100 to +100
  contrast: number;              // -100 to +100
  saturation: number;            // -100 to +100
  hue: number;                   // 0-360
  blur: number;                  // 0-20 (px)
  opacity: number;               // 0-1
}

// GIF Object
interface GifObject extends BaseDrawingObject {
  type: 'gif';
  gif_url: string;               // URL to GIF
  storage_key: string;
  frame_count?: number;
  animation_duration?: number;   // milliseconds
  is_playing: boolean;
  original_width: number;
  original_height: number;
  filters?: ImageFilters;
}

// Selection Boundary Object (temporary, not persisted)
interface SelectionBox {
  object_ids: string[];          // Selected object IDs
  bounding_box: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  handles: Handle[];             // Resize/rotate handles
}

interface Handle {
  id: string;
  position: Point;
  type: 'corner' | 'edge' | 'rotate';
}

// Layer Object (for layer management)
interface Layer {
  id: string;
  name: string;
  object_ids: string[];          // Objects in this layer
  is_visible: boolean;
  is_locked: boolean;
  opacity: number;
  blend_mode: string;
}
```

### 10.2 Board Object Storage Format (JSONB)

```json
{
  "id": "8f4c2e1d-9a3b-4c5e-8f1a-2b3c4d5e6f7g",
  "type": "pen",
  "owner_id": "participant-uuid",
  "created_at": 1693459200000,
  "updated_at": 1693459215000,
  "version": 1,
  "layer_order": 5,
  "is_locked": false,
  "is_selected": false,
  "transform": {
    "x": 100,
    "y": 150,
    "width": 0,
    "height": 0,
    "rotation": 0,
    "scale_x": 1,
    "scale_y": 1
  },
  "points": [
    { "x": 100, "y": 150, "pressure": 0.8 },
    { "x": 102, "y": 155, "pressure": 0.85 },
    { "x": 105, "y": 162, "pressure": 0.9 }
  ],
  "color": "#FF5733",
  "stroke_width": 3,
  "opacity": 1,
  "stroke_style": "solid",
  "smooth_level": 0.7
}
```

### 10.3 Undo/Redo Stack

```typescript
interface UndoRedoStack {
  undo_stack: Operation[];       // List of completed operations
  redo_stack: Operation[];       // List of undone operations
  max_size: number;              // Default: 100 operations
}

interface Operation {
  id: string;
  type: 'create' | 'update' | 'delete' | 'batch';
  affected_objects: {
    id: string;
    before_state: DrawingObject;
    after_state: DrawingObject;
  }[];
  timestamp: number;
  executed_by: string;
}
```

### 10.4 Layer Management

```typescript
interface BoardLayers {
  party_id: string;
  layers: Layer[];
  active_layer_id: string;       // Currently selected layer
  layer_order: string[];         // Layer IDs in display order
}

// Client-side layer panel shows:
// - Layer 1: [Pencil icon] Background (10 objects)
// - Layer 2: [Eye icon] Shapes (5 objects) <- Active
// - Layer 3: [Eye icon] Text & Images (3 objects)
// Each layer can be toggled visibility, locked, or renamed
```

---

## 11. Party Management Flow

### 11.1 Create Party Flow

```mermaid
sequenceDiagram
    participant User as User
    participant Client as Client App
    participant API as Backend API
    participant Service as Party Service
    participant DB as Database
    participant Cache as Redis

    User->>Client: Click "Create Party"
    Client->>Client: Navigate to Create Party page
    User->>Client: Enter max members (1-10)
    Client->>Client: Validate input
    User->>Client: Click "Create"
    
    Client->>API: POST /parties/create
    Note over Client,API: Body: { max_members: 5 }
    
    API->>Service: createParty(max_members, user_id)
    Service->>Service: Generate unique 6-char code
    loop Until unique
        Service->>Cache: Check if code exists
        Cache-->>Service: Code status
    end
    
    Service->>DB: Create party record
    Note over DB: Party created with status='active'
    DB-->>Service: party_id, code
    
    Service->>DB: Create participant record
    Note over DB: User added as host (is_host=true)
    DB-->>Service: participant_id
    
    Service-->>API: { party_id, code, max_members }
    API-->>Client: 200 OK
    
    Client->>Client: Store party data locally
    Client->>Client: Show party code in large display
    Client->>Client: Show "Share Code" button
    User->>User: Shares code with others
```

### 11.2 Join Party Flow

```mermaid
sequenceDiagram
    participant User as User
    participant Client as Client App
    participant API as Backend API
    participant Service as Party Service
    participant DB as Database

    User->>Client: Click "Join Party"
    Client->>Client: Navigate to Join page
    User->>Client: Enter 6-char code (A7K9P2)
    Client->>Client: Validate format
    User->>Client: Click "Join"
    
    Client->>API: POST /parties/join
    Note over Client,API: Body: { code: 'A7K9P2' }
    
    API->>Service: joinParty(code, user_id)
    Service->>DB: Find party by code
    DB-->>Service: party or null
    
    alt Party not found
        Service-->>API: { error: 'Invalid code' }
        API-->>Client: 404 Not Found
        Client->>User: Show "Invalid Party Code"
    else Party found
        Service->>Service: Check current_members < max_members
        
        alt Party is full
            Service-->>API: { error: 'Party full' }
            API-->>Client: 409 Conflict
            Client->>User: Show "Party is Full"
        else Party has space
            Service->>DB: Create participant record
            DB-->>Service: participant_id
            Service->>DB: Increment party.current_members
            Service-->>API: { party_id, code, max_members, current_members }
            API-->>Client: 200 OK
            Client->>Client: Store party data
            Client->>Client: Connect to WebSocket
            Client->>Client: Emit 'party:join' event
            Client->>User: Redirect to Whiteboard
        end
    end
```

### 11.3 Leave Party Flow

```
1. User closes browser/tab
   → Disconnect event triggered
   
2. OR User clicks "Leave Party"
   → Client emits 'party:leave' event
   
3. Server receives disconnect/leave
   → Update participant status
   → Decrement party.current_members
   → Broadcast 'party:member:left' to remaining members
   
4. If current_members == 0
   → Set party.status = 'inactive'
   → Optional: Archive/delete after TTL (24 hours)
   
5. Client
   → Clear local party data
   → Redirect to home page
   → Close WebSocket connection
```

---

## 12. Data Flow Diagrams

### 12.1 Drawing Creation Data Flow

```mermaid
graph TD
    A["User draws on canvas<br/>(Mouse event)"]
    B["Canvas handler captures<br/>coordinates & pressure"]
    C["Create PenStroke object<br/>in local state"]
    D["Render on client canvas<br/>using Fabric.js"]
    E["Emit 'drawing:stroke:create'<br/>via WebSocket"]
    F["Server validates stroke data"]
    G["Server applies to canonical state"]
    H["Server broadcasts to room"]
    I["Redis publishes to other servers"]
    J["Other clients receive event"]
    K["Update local Zustand store"]
    L["Re-render with new stroke"]
    
    A --> B
    B --> C
    C --> D
    C --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
    K --> L
    
    H -.->|Also broadcasts back| E
    E -.->|Server ACK| D
```

### 12.2 Image Upload Data Flow

```mermaid
graph TD
    A["User selects image<br/>from file system"]
    B["Client validates file<br/>size, type, dimensions"]
    C["Show upload progress"]
    D["Upload to AWS S3/<br/>Cloudinary via API"]
    E["Backend stores metadata<br/>in Images table"]
    F["Return image URL"]
    G["Create ImageObject<br/>on canvas"]
    H["Emit 'media:image:upload'<br/>event"]
    I["Server validates & persists"]
    J["Broadcast to all clients<br/>in room"]
    K["Other clients render<br/>image from CDN URL"]
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
```

### 12.3 State Synchronization Data Flow

```mermaid
graph TD
    A["New user joins party"]
    B["Client emits 'sync:request'"]
    C["Server fetches full board state<br/>from database"]
    D["Server queries all non-deleted<br/>BoardObjects"]
    E["Serialize board state to JSON"]
    F["Emit 'sync:full_state' with<br/>all drawing objects"]
    G["Client receives full state"]
    H["Merge with local state"]
    I["Clear undo/redo stack"]
    J["Re-render entire canvas"]
    K["Emit 'sync:acknowledgement'"]
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
```

---

## 13. Sequence Diagrams

### 13.1 Complete Session Lifecycle

```mermaid
sequenceDiagram
    participant User as User
    participant Client as Client Browser
    participant Server as Backend Server
    participant DB as PostgreSQL
    participant Redis as Redis
    participant OtherUser as Other User

    User->>Client: Navigate to WhiteLab
    Client->>Client: Load React app
    
    User->>Client: Enter code & join
    Client->>Server: POST /parties/join (code)
    Server->>DB: Query party by code
    Server->>DB: Create participant record
    Server-->>Client: { party_id, members }
    
    Client->>Client: Initialize WebSocket
    Client->>Server: WebSocket connect
    Server->>Redis: Subscribe to party channel
    
    Client->>Server: emit 'party:join'
    Server->>Server: Add socket to room
    Server->>DB: Fetch board state
    Server-->>Client: emit 'sync:full_state'
    Client->>Client: Render all objects
    
    Server->>OtherUser: broadcast 'party:member:joined'
    
    User->>Client: Draw on canvas
    Client->>Server: emit 'drawing:stroke:create'
    Server->>DB: Insert board_object
    Server->>Redis: publish stroke event
    Redis-->>OtherUser: deliver to other client
    OtherUser->>OtherUser: Render stroke
    
    Server-->>Client: emit stroke_created (ACK)
    
    User->>Client: Hover over object
    Client->>Client: Show selection box
    User->>Client: Move object
    Client->>Server: emit 'drawing:object:update'
    Server->>Server: Update canonical state
    Server->>Redis: publish update
    Redis-->>OtherUser: broadcast update
    
    User->>Client: Upload image
    Client->>Server: POST /files/upload
    Server->>Server: Upload to S3
    Server->>DB: Store image metadata
    Server-->>Client: { imageUrl }
    
    Client->>Client: Create ImageObject
    Client->>Server: emit 'media:image:upload'
    Server->>Redis: broadcast
    Redis-->>OtherUser: show image
    
    User->>Client: Click "Leave Party"
    Client->>Server: emit 'party:leave'
    Server->>DB: Update participant status
    Server->>Redis: broadcast member_left
    Redis-->>OtherUser: notify left
    Server->>Client: emit disconnect
    Client->>Client: Clear state, redirect home
```

### 13.2 Conflict Resolution Sequence

```mermaid
sequenceDiagram
    participant ClientA as Client A
    participant ClientB as Client B
    participant Server as Server
    participant Canonical as Canonical State

    Note over ClientA,Server: Simultaneous edits on same object

    ClientA->>ClientA: Move rectangle (local state)
    ClientA->>ClientA: Render immediately
    ClientA->>Server: emit update_object (v=1, ts=100ms)

    ClientB->>ClientB: Resize rectangle (local state)
    ClientB->>ClientB: Render immediately
    ClientB->>Server: emit update_object (v=1, ts=102ms)

    par Server Processing
        Server->>Canonical: Apply ClientA update (ts=100ms) [FIRST]
        Server->>Canonical: version → 2
        Note over Canonical: Move applied, version = 2
    and
        Server->>Canonical: Apply ClientB update (ts=102ms) [SECOND]
        Note over Canonical: Conflict! ClientB uses v=1 but canonical is v=2
        Server->>Server: Conflict detected: ts(102) > ts(100)
        Note over Server: ClientB wins (later timestamp)
        Server->>Canonical: Revert to pre-conflict state
        Server->>Canonical: Apply ClientB update
        Server->>Canonical: version → 3
    end

    Server-->>ClientA: broadcast update_object (resize, v=3, ts=102ms)
    Server-->>ClientB: emit acknowledgement (v=3, ts=102ms)
    Server-->>ClientA: emit acknowledgement (update_failed, merge_needed)

    ClientA->>ClientA: Receive update from server
    ClientA->>ClientA: Merge: Keep local move, apply server resize
    ClientA->>ClientA: Sync local state with server state
    ClientA->>ClientA: Re-render with merged state

    ClientB->>ClientB: Receive ACK
    ClientB->>ClientB: State already correct
```

### 13.3 Reconnection After Disconnection

```mermaid
sequenceDiagram
    participant Client as Client
    participant Server as Server
    participant Cache as Session Cache
    participant EventBuffer as Event Buffer

    Note over Client,Server: User's network drops

    Client->>Server: Close connection
    Note over Client: Connection lost!
    
    Server->>Cache: Mark session as disconnected
    Server->>EventBuffer: Buffer events for this user (5 min)
    
    Note over Client: User reconnects after 30 seconds

    Client->>Server: Reconnect with session_token
    Server->>Cache: Lookup session
    Cache-->>Server: Session found
    
    Server->>EventBuffer: Query buffered events
    EventBuffer-->>Server: [ event1, event2, ... ]
    
    Server-->>Client: emit reconnect_acknowledged
    Server-->>Client: emit buffered_events (catch-up)
    Client->>Client: Apply buffered events to local state
    Client->>Client: Re-render canvas
    
    Client->>Server: emit sync:request (validate state)
    Server->>Server: Compare checksums
    alt States match
        Server-->>Client: emit sync:valid
    else States diverged
        Server-->>Client: emit sync:full_state
        Client->>Client: Accept server as authoritative
    end
    
    Note over Client: Fully reconnected and synced
```

---

## 14. Folder Structure Overview

Complete directory tree is provided in section 15.

### Key Principles

1. **Separation of Concerns**: Each folder handles one responsibility
2. **Feature Isolation**: Features are self-contained with their own hooks, services, types
3. **Scalability**: Easy to add new features, tools, or drawing object types
4. **Testing**: Test files mirror source structure
5. **Shared Code**: Common utilities in `utils/`, `types/`, `constants/`
6. **Configuration**: All config centralized in `config/` folders

---

## 15. Complete Project Directory Tree

```
whitelab/
│
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # GitHub Actions CI/CD
│   │   ├── deploy.yml          # Deployment workflow
│   │   └── test.yml            # Test workflow
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.md
│       └── feature_request.md
│
├── .gitignore                   # Git ignore rules
├── .env.example                 # Environment variables template
├── README.md                    # Project documentation
├── LICENSE                      # License file (MIT)
├── docker-compose.yml           # Docker Compose for local dev
├── Makefile                     # Common commands
│
├── client/                      # Frontend React Application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── CreatePartyPage.tsx
│   │   │   ├── JoinPartyPage.tsx
│   │   │   ├── WhiteboardPage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Loading.tsx
│   │   │   │   ├── Toast.tsx
│   │   │   │   └── ErrorBoundary.tsx
│   │   │   │
│   │   │   ├── whiteboard/
│   │   │   │   ├── Canvas.tsx
│   │   │   │   ├── Toolbar.tsx
│   │   │   │   ├── ToolOptions.tsx
│   │   │   │   ├── ColorPicker.tsx
│   │   │   │   ├── StrokeWidthPicker.tsx
│   │   │   │   ├── LayerPanel.tsx
│   │   │   │   ├── LayerItem.tsx
│   │   │   │   ├── CursorTracker.tsx
│   │   │   │   ├── ParticipantList.tsx
│   │   │   │   ├── ParticipantBadge.tsx
│   │   │   │   ├── UndoRedoButtons.tsx
│   │   │   │   ├── ZoomControls.tsx
│   │   │   │   └── CanvasSettings.tsx
│   │   │   │
│   │   │   └── party/
│   │   │       ├── PartyForm.tsx
│   │   │       ├── PartyInfo.tsx
│   │   │       ├── JoinForm.tsx
│   │   │       ├── CodeInput.tsx
│   │   │       └── PartyHeader.tsx
│   │   │
│   │   ├── features/
│   │   │   ├── whiteboard/
│   │   │   │   ├── hooks/
│   │   │   │   │   ├── useCanvas.ts
│   │   │   │   │   ├── useDrawing.ts
│   │   │   │   │   ├── useSync.ts
│   │   │   │   │   ├── useZoom.ts
│   │   │   │   │   ├── usePan.ts
│   │   │   │   │   ├── useUndoRedo.ts
│   │   │   │   │   ├── useSelection.ts
│   │   │   │   │   └── useTools.ts
│   │   │   │   │
│   │   │   │   ├── store/
│   │   │   │   │   ├── whiteboardStore.ts
│   │   │   │   │   ├── drawingHistoryStore.ts
│   │   │   │   │   ├── selectionStore.ts
│   │   │   │   │   └── toolStore.ts
│   │   │   │   │
│   │   │   │   └── types/
│   │   │   │       └── whiteboard.types.ts
│   │   │   │
│   │   │   └── party/
│   │   │       ├── hooks/
│   │   │       │   ├── usePartyCreation.ts
│   │   │       │   ├── usePartyJoin.ts
│   │   │       │   ├── usePartyState.ts
│   │   │       │   └── usePartyMembers.ts
│   │   │       │
│   │   │       ├── store/
│   │   │       │   └── partyStore.ts
│   │   │       │
│   │   │       └── types/
│   │   │           └── party.types.ts
│   │   │
│   │   ├── hooks/
│   │   │   ├── useSocket.ts
│   │   │   ├── useAuth.ts
│   │   │   ├── useLocalStorage.ts
│   │   │   ├── useMediaQuery.ts
│   │   │   ├── useWindowSize.ts
│   │   │   └── useDragDrop.ts
│   │   │
│   │   ├── contexts/
│   │   │   ├── SocketContext.tsx
│   │   │   ├── PartyContext.tsx
│   │   │   └── ThemeContext.tsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   ├── partyService.ts
│   │   │   ├── whiteboardService.ts
│   │   │   ├── fileUploadService.ts
│   │   │   ├── storageService.ts
│   │   │   └── indexedDB.ts
│   │   │
│   │   ├── socket/
│   │   │   ├── socketClient.ts
│   │   │   ├── listeners/
│   │   │   │   ├── drawingListeners.ts
│   │   │   │   ├── partyListeners.ts
│   │   │   │   ├── syncListeners.ts
│   │   │   │   └── errorListeners.ts
│   │   │   │
│   │   │   ├── emitters/
│   │   │   │   ├── drawingEmitters.ts
│   │   │   │   ├── partyEmitters.ts
│   │   │   │   └── presenceEmitters.ts
│   │   │   │
│   │   │   ├── events.ts
│   │   │   └── reconnection.ts
│   │   │
│   │   ├── canvas/
│   │   │   ├── canvasManager.ts
│   │   │   ├── drawingEngine.ts
│   │   │   ├── selectionEngine.ts
│   │   │   ├── transformEngine.ts
│   │   │   ├── layers.ts
│   │   │   ├── rendering.ts
│   │   │   ├── caching.ts
│   │   │   └── performance.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── validators.ts
│   │   │   ├── formatters.ts
│   │   │   ├── generators.ts
│   │   │   ├── debounce.ts
│   │   │   ├── throttle.ts
│   │   │   ├── colors.ts
│   │   │   ├── math.ts
│   │   │   ├── errors.ts
│   │   │   └── storage.ts
│   │   │
│   │   ├── assets/
│   │   │   ├── icons/
│   │   │   │   ├── pen.svg
│   │   │   │   ├── eraser.svg
│   │   │   │   ├── rectangle.svg
│   │   │   │   ├── circle.svg
│   │   │   │   ├── triangle.svg
│   │   │   │   ├── line.svg
│   │   │   │   ├── arrow.svg
│   │   │   │   ├── text.svg
│   │   │   │   ├── undo.svg
│   │   │   │   ├── redo.svg
│   │   │   │   ├── zoom-in.svg
│   │   │   │   └── zoom-out.svg
│   │   │   │
│   │   │   ├── images/
│   │   │   │   ├── logo.png
│   │   │   │   ├── placeholder.png
│   │   │   │   └── cursors/
│   │   │   │       ├── default.cur
│   │   │   │       ├── pen.cur
│   │   │   │       ├── eraser.cur
│   │   │   │       └── text.cur
│   │   │   │
│   │   │   └── fonts/
│   │   │       ├── inter.woff2
│   │   │       └── roboto.woff2
│   │   │
│   │   ├── styles/
│   │   │   ├── globals.css
│   │   │   ├── tailwind.config.ts
│   │   │   ├── theme.ts
│   │   │   ├── animations.css
│   │   │   └── variables.css
│   │   │
│   │   ├── types/
│   │   │   ├── index.ts
│   │   │   ├── board.types.ts
│   │   │   ├── user.types.ts
│   │   │   ├── drawing.types.ts
│   │   │   ├── api.types.ts
│   │   │   ├── socket.types.ts
│   │   │   └── events.types.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   │
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   │
│   ├── tests/
│   │   ├── unit/
│   │   │   ├── utils/
│   │   │   ├── hooks/
│   │   │   └── services/
│   │   │
│   │   ├── integration/
│   │   │   ├── whiteboard.test.tsx
│   │   │   ├── party.test.tsx
│   │   │   └── socket.test.ts
│   │   │
│   │   └── e2e/
│   │       ├── collaboration.test.ts
│   │       └── drawing.test.ts
│   │
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vitest.config.ts
│   ├── .env.example
│   └── package.json
│
├── server/                      # Backend Node.js/Express Application
│   ├── src/
│   │   ├── routes/
│   │   │   ├── index.ts
│   │   │   ├── parties.routes.ts
│   │   │   ├── health.routes.ts
│   │   │   └── files.routes.ts
│   │   │
│   │   ├── controllers/
│   │   │   ├── partyController.ts
│   │   │   ├── healthController.ts
│   │   │   └── fileController.ts
│   │   │
│   │   ├── services/
│   │   │   ├── partyService.ts
│   │   │   ├── whiteboardService.ts
│   │   │   ├── fileUploadService.ts
│   │   │   ├── cacheService.ts
│   │   │   ├── syncService.ts
│   │   │   └── presenceService.ts
│   │   │
│   │   ├── repositories/
│   │   │   ├── partyRepository.ts
│   │   │   ├── boardObjectRepository.ts
│   │   │   ├── participantRepository.ts
│   │   │   └── imageRepository.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── errorHandler.ts
│   │   │   ├── logger.ts
│   │   │   ├── cors.ts
│   │   │   ├── rateLimiter.ts
│   │   │   ├── validator.ts
│   │   │   ├── helmet.ts
│   │   │   └── authentication.ts
│   │   │
│   │   ├── validators/
│   │   │   ├── partyValidator.ts
│   │   │   ├── drawingValidator.ts
│   │   │   ├── fileValidator.ts
│   │   │   └── schemas.ts
│   │   │
│   │   ├── socket/
│   │   │   ├── socketSetup.ts
│   │   │   ├── handlers/
│   │   │   │   ├── connectionHandler.ts
│   │   │   │   ├── drawingHandler.ts
│   │   │   │   ├── partyHandler.ts
│   │   │   │   ├── fileHandler.ts
│   │   │   │   ├── syncHandler.ts
│   │   │   │   └── disconnectionHandler.ts
│   │   │   │
│   │   │   ├── events.ts
│   │   │   ├── rooms.ts
│   │   │   ├── broadcasting.ts
│   │   │   ├── sync.ts
│   │   │   └── conflict.ts
│   │   │
│   │   ├── database/
│   │   │   ├── connection.ts
│   │   │   ├── migrations.ts
│   │   │   └── seed.ts
│   │   │
│   │   ├── models/
│   │   │   ├── Party.ts
│   │   │   ├── BoardObject.ts
│   │   │   ├── Participant.ts
│   │   │   └── Image.ts
│   │   │
│   │   ├── config/
│   │   │   ├── environment.ts
│   │   │   ├── database.ts
│   │   │   ├── redis.ts
│   │   │   ├── aws.ts
│   │   │   ├── socket.ts
│   │   │   └── cors.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── logger.ts
│   │   │   ├── codeGenerator.ts
│   │   │   ├── errors.ts
│   │   │   ├── validators.ts
│   │   │   ├── jwt.ts
│   │   │   ├── transformers.ts
│   │   │   └── eventBuffer.ts
│   │   │
│   │   ├── types/
│   │   │   ├── index.ts
│   │   │   ├── express.d.ts
│   │   │   ├── socket.d.ts
│   │   │   ├── models.ts
│   │   │   ├── api.ts
│   │   │   └── events.ts
│   │   │
│   │   ├── constants/
│   │   │   ├── errorMessages.ts
│   │   │   ├── eventNames.ts
│   │   │   └── config.ts
│   │   │
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   │       └── migration_timestamp/
│   │
│   ├── tests/
│   │   ├── unit/
│   │   │   ├── services/
│   │   │   ├── repositories/
│   │   │   └── utils/
│   │   │
│   │   ├── integration/
│   │   │   ├── parties.test.ts
│   │   │   ├── whiteboard.test.ts
│   │   │   └── files.test.ts
│   │   │
│   │   └── socket/
│   │       ├── drawing.test.ts
│   │       ├── party.test.ts
│   │       └── sync.test.ts
│   │
│   ├── .env.example
│   ├── tsconfig.json
│   ├── jest.config.js
│   ├── package.json
│   └── README.md
│
├── shared/                      # Shared code between client & server
│   ├── types/
│   │   ├── board.types.ts
│   │   ├── party.types.ts
│   │   ├── user.types.ts
│   │   ├── drawing.types.ts
│   │   └── events.types.ts
│   │
│   ├── constants/
│   │   ├── eventNames.ts
│   │   ├── errorMessages.ts
│   │   └── limits.ts
│   │
│   ├── validators/
│   │   ├── code.ts
│   │   ├── colors.ts
│   │   └── dimensions.ts
│   │
│   ├── utils/
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   └── transformers.ts
│   │
│   └── package.json
│
├── docs/                        # Documentation
│   ├── ARCHITECTURE.md          # This file
│   ├── API.md                   # REST API documentation
│   ├── WEBSOCKET.md             # WebSocket events documentation
│   ├── DATABASE.md              # Database schema documentation
│   ├── DEPLOYMENT.md            # Deployment guide
│   ├── SECURITY.md              # Security guidelines
│   ├── CONTRIBUTING.md          # Contributing guidelines
│   ├── TROUBLESHOOTING.md       # Troubleshooting guide
│   ├── SCALABILITY.md           # Scaling guide
│   │
│   └── diagrams/
│       ├── system-architecture.png
│       ├── data-flow.png
│       └── sequence-diagrams.png
│
├── docker/
│   ├── Dockerfile.client       # Frontend Docker image
│   ├── Dockerfile.server       # Backend Docker image
│   └── Dockerfile.dev          # Development environment image
│
├── config/
│   ├── nginx.conf              # Nginx configuration for production
│   ├── docker-compose.prod.yml # Production compose file
│   └── kubernetes/             # K8s manifests (optional)
│       ├── deployment.yml
│       ├── service.yml
│       └── ingress.yml
│
├── scripts/
│   ├── setup.sh                # Setup script
│   ├── dev.sh                  # Start development environment
│   ├── build.sh                # Build script
│   ├── migrate.sh              # Database migration script
│   └── seed.sh                 # Seed database script
│
├── tests/
│   ├── e2e/
│   │   ├── user-flow.test.ts
│   │   ├── collaboration.test.ts
│   │   └── performance.test.ts
│   │
│   └── load/
│       ├── load-test.ts
│       └── websocket-load.ts
│
└── .github/
    ├── workflows/
    │   ├── ci.yml
    │   ├── deploy.yml
    │   └── test.yml
    │
    └── pull_request_template.md
```

---

## 16. .gitignore

```gitignore
# ====================
# Operating System Files
# ====================
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
*.swp
*.swo
*~

# ====================
# Node.js / npm
# ====================
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
package-lock.json
yarn.lock
pnpm-lock.yaml
.npm
.eslintcache
dist/
build/

# ====================
# Vite
# ====================
.vite/
.vite-*
dist/
*.local

# ====================
# TypeScript
# ====================
*.tsbuildinfo
dist/

# ====================
# Prisma
# ====================
prisma/migrations/
.env.local
.env.*.local

# ====================
# IDE / Code Editors
# ====================
.vscode/
.idea/
*.swp
*.swo
*.sublime-workspace
*.sublime-project
.env.local
.env.*.local
.vscode-test

# WebStorm
.idea/
*.iml
*.iws
*.ipr
out/

# VS Code
.vscode/
.vscode-test

# Sublime Text
*.sublime-project
*.sublime-workspace

# Vim
[._]*.s[a-v][a-z]
[._]*.sw[a-p]
[._]s[a-v][a-z]
[._]sw[a-p]

# ====================
# Environment Variables
# ====================
.env
.env.local
.env.*.local
.env.production.local
.env.development.local
.env.test.local

# ====================
# Build & Distribution
# ====================
dist/
build/
out/
*.tsbuildinfo
.next/
.nuxt/
coverage/
*.orig

# ====================
# Logs
# ====================
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*
*.log

# ====================
# Testing
# ====================
coverage/
.nyc_output/
*.lcov
.jest-cache/
.vitest/

# ====================
# Database
# ====================
*.db
*.sqlite
*.sqlite3
*.db-journal
prisma/.env

# ====================
# Docker
# ====================
.dockerignore
docker-compose.override.yml

# ====================
# OS Generated Files
# ====================
.vscode-test/
.vscode-test-server/

# ====================
# Temporary Files
# ====================
*.tmp
*.temp
*.bak
*.backup
*.orig

# ====================
# AWS / S3
# ====================
.aws/
.s3-*

# ====================
# Redis Cache
# ====================
dump.rdb

# ====================
# Application Specific
# ====================
temp/
tmp/
cache/
.cache/
```

---

## 17. README Structure

```markdown
# WhiteLab - Real-Time Collaborative Whiteboard

> A production-ready collaborative whiteboard platform for teams to draw, brainstorm, and create together in real-time.

## Table of Contents

- [Features](#features)
- [Live Demo](#live-demo)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Installation](#installation)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [WebSocket Events](#websocket-events)
- [Database Schema](#database-schema)
- [Deployment](#deployment)
- [Security](#security)
- [Performance](#performance)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)

---

## Features

### Core Features
- ✅ Real-time collaborative drawing with <100ms latency
- ✅ Infinite canvas with zoom and pan
- ✅ Rich drawing tools: Pen, Eraser, Shapes (Rectangle, Circle, Triangle), Lines, Arrows, Text
- ✅ Image upload and GIF integration
- ✅ Undo/Redo with full history
- ✅ Live cursor tracking for all participants
- ✅ Layer management
- ✅ Copy/Paste functionality
- ✅ Color picker and customizable brush sizes

### Collaboration
- ✅ Create or join parties with unique 6-character codes
- ✅ Support for 1-10 concurrent participants per party
- ✅ Real-time participant list with color indicators
- ✅ Automatic state synchronization for new joiners
- ✅ Session persistence and reconnection support

### Non-Functional
- ✅ Built with TypeScript for type safety
- ✅ Fully responsive (Desktop, Tablet, Mobile)
- ✅ Optimized performance with canvas caching
- ✅ Scalable WebSocket architecture with Redis
- ✅ Production-ready security (TLS, CORS, Input Validation)

---

## Live Demo

[Demo URL] (coming soon)

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18+ | UI Framework |
| TypeScript | 5+ | Type Safety |
| Vite | 4+ | Build Tool |
| Fabric.js | 5+ | Canvas Library |
| Tailwind CSS | 3+ | Styling |
| Zustand | 4+ | State Management |
| Socket.IO Client | 4+ | Real-Time Communication |
| Axios | 1+ | HTTP Client |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18+ | Runtime |
| Express.js | 4+ | Web Framework |
| Socket.IO | 4+ | WebSocket Library |
| Prisma | 4+ | ORM |
| PostgreSQL | 14+ | Database |
| Redis | 7+ | Cache & Pub/Sub |
| Zod | 3+ | Validation |
| Winston | 3+ | Logging |

### DevOps
| Technology | Purpose |
|------------|---------|
| Docker | Containerization |
| Docker Compose | Local Development |
| GitHub Actions | CI/CD |
| AWS S3 / Cloudinary | Image Storage |

---

## Architecture

### High-Level Overview

WhiteLab follows a **scalable, real-time, event-driven architecture**:

```
Frontend (React + Fabric.js)
        ↓
    WebSocket
        ↓
Backend (Express + Socket.IO)
        ↓
    PostgreSQL + Redis
```

### Key Components

1. **Client**: React SPA with Fabric.js canvas
2. **Gateway**: Socket.IO WebSocket server
3. **Services**: Business logic (Party, Whiteboard, Sync)
4. **Database**: PostgreSQL for persistence
5. **Cache**: Redis for sessions and pub/sub
6. **Storage**: AWS S3/Cloudinary for images

See [ARCHITECTURE.md](./docs/ARCHITECTURE.md) for detailed architecture diagrams.

---

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- npm or yarn
- Git

### Clone & Setup

\`\`\`bash
# Clone repository
git clone https://github.com/yourusername/whitelab.git
cd whitelab

# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..

# Install server dependencies
cd server && npm install && cd ..

# Setup environment files
cp client/.env.example client/.env.local
cp server/.env.example server/.env.local
\`\`\`

### Start Development

\`\`\`bash
# Using docker-compose (recommended)
docker-compose up

# Or manually
# Terminal 1: Frontend
cd client && npm run dev

# Terminal 2: Backend
cd server && npm run dev
\`\`\`

---

## Installation

### Manual Installation

#### 1. Clone Repository
\`\`\`bash
git clone https://github.com/yourusername/whitelab.git
cd whitelab
\`\`\`

#### 2. Setup Frontend

\`\`\`bash
cd client

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Configure environment
# Edit .env.local with your settings
\`\`\`

#### 3. Setup Backend

\`\`\`bash
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Configure database
# Edit .env.local with PostgreSQL URL

# Run migrations
npx prisma migrate dev

# Seed database (optional)
npm run seed
\`\`\`

#### 4. Configure Environment

**Frontend (.env.local):**
\`\`\`
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3001
\`\`\`

**Backend (.env.local):**
\`\`\`
DATABASE_URL="postgresql://user:password@localhost:5432/whitelab"
REDIS_URL="redis://localhost:6379"
NODE_ENV="development"
PORT=3000
SOCKET_PORT=3001
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
\`\`\`

---

## Running Locally

### Option 1: Docker Compose (Recommended)

\`\`\`bash
docker-compose up
\`\`\`

Services will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- WebSocket: ws://localhost:3001
- PostgreSQL: localhost:5432
- Redis: localhost:6379

### Option 2: Manual Development

**Terminal 1 - Frontend:**
\`\`\`bash
cd client
npm run dev
# Runs on http://localhost:5173
\`\`\`

**Terminal 2 - Backend:**
\`\`\`bash
cd server
npm run dev
# Runs on http://localhost:3000
# WebSocket on http://localhost:3001
\`\`\`

**Terminal 3 - Database (if not using Docker):**
\`\`\`bash
# Ensure PostgreSQL and Redis are running
psql -U postgres
\`\`\`

---

## Project Structure

```
whitelab/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # UI components
│   │   ├── features/      # Feature modules
│   │   ├── hooks/         # Custom hooks
│   │   ├── services/      # API services
│   │   ├── socket/        # WebSocket client
│   │   ├── canvas/        # Canvas utilities
│   │   ├── utils/         # Utility functions
│   │   ├── types/         # TypeScript types
│   │   └── styles/        # Global styles
│   └── ...
│
├── server/                # Node.js backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── socket/        # WebSocket handlers
│   │   ├── database/      # DB connection
│   │   ├── middleware/    # Express middleware
│   │   ├── validators/    # Input validation
│   │   ├── config/        # Configuration
│   │   └── utils/         # Utilities
│   ├── prisma/            # Database schema
│   └── ...
│
├── shared/                # Shared types & constants
├── docs/                  # Documentation
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── WEBSOCKET.md
│   └── ...
└── ...
```

See [Folder Structure](./docs/ARCHITECTURE.md#15-complete-project-directory-tree) for detailed layout.

---

## API Documentation

### REST API Endpoints

#### Party Management

\`\`\`
POST   /api/parties/create          Create a new party
POST   /api/parties/join            Join an existing party
GET    /api/parties/:id             Get party details
DELETE /api/parties/:id             Leave/delete party
\`\`\`

#### File Upload

\`\`\`
POST   /api/files/upload            Upload image
GET    /api/files/:id               Get file metadata
\`\`\`

#### Health

\`\`\`
GET    /health                      Server health check
\`\`\`

Full API documentation: [API.md](./docs/API.md)

---

## WebSocket Events

### Client → Server

\`\`\`
party:join                   Join a party
drawing:stroke:create        Create pen stroke
drawing:object:create        Create shape/object
drawing:object:update        Update drawing object
drawing:object:delete        Delete drawing object
tool:change                  Change active tool
presence:cursor:update       Update cursor position
media:image:upload           Notify image upload
sync:request                 Request full board state
\`\`\`

### Server → Client

\`\`\`
party:joined                 Successfully joined
party:member:joined          Another user joined
drawing:stroke:created       Stroke from other user
drawing:object:updated       Object updated by other
presence:cursor:updated      Cursor position update
sync:full_state              Complete board state
\`\`\`

Full event documentation: [WEBSOCKET.md](./docs/WEBSOCKET.md)

---

## Database Schema

WhiteLab uses PostgreSQL with the following main tables:

- **parties**: Party information and metadata
- **participants**: Users in each party
- **board_objects**: All drawable elements
- **images**: Uploaded images metadata
- **board_history**: Audit trail (optional)
- **sessions**: Active user sessions

Full schema details: [DATABASE.md](./docs/DATABASE.md)

---

## Deployment

### Production Deployment

#### Prerequisites
- AWS Account (for S3 and RDS)
- GitHub Account (for CI/CD)
- Docker Registry (Docker Hub, ECR, etc.)

#### Steps

1. **Configure Environment**
   - Set production environment variables
   - Configure database and Redis on AWS RDS/ElastiCache

2. **Build Docker Images**
   \`\`\`bash
   docker build -f docker/Dockerfile.client -t whitelab-client .
   docker build -f docker/Dockerfile.server -t whitelab-server .
   \`\`\`

3. **Deploy**
   - Frontend: Deploy to Vercel, Netlify, or S3 + CloudFront
   - Backend: Deploy to AWS ECS, EC2, or Heroku

4. **Configure CI/CD**
   - GitHub Actions workflows in `.github/workflows/`

See [DEPLOYMENT.md](./docs/DEPLOYMENT.md) for detailed guide.

---

## Security

### Built-In Security Features

- ✅ **TLS 1.3**: All WebSocket connections encrypted
- ✅ **CORS**: Strict origin validation
- ✅ **Rate Limiting**: Prevent abuse
- ✅ **Input Validation**: Zod schemas for all inputs
- ✅ **XSS Prevention**: Content Security Policy headers
- ✅ **Helmet.js**: Security headers
- ✅ **Environment Variables**: No hardcoded secrets
- ✅ **File Upload Validation**: Size and type checks

### Security Checklist

- [ ] Update environment variables for production
- [ ] Enable HTTPS/TLS certificates
- [ ] Configure firewall rules
- [ ] Set up monitoring and logging
- [ ] Regular security audits

See [SECURITY.md](./docs/SECURITY.md) for detailed security guidelines.

---

## Performance

### Optimization Techniques

- **Canvas Rendering**: Fabric.js rendering optimization
- **Event Throttling**: Rate-limit drawing events
- **State Compression**: Minimize payload sizes
- **Caching**: Redis for session and data caching
- **CDN**: Cloudinary for image delivery
- **Horizontal Scaling**: Redis adapter for multi-server setup

### Benchmarks

- Drawing latency: <50ms
- Broadcast latency: <100ms
- Concurrent parties: 1000+
- Participants per party: 10

See [SCALABILITY.md](./docs/SCALABILITY.md) for performance details.

---

## Troubleshooting

### Common Issues

**WebSocket Connection Failed**
- Check CORS configuration
- Verify socket port (default: 3001)
- Check firewall rules

**Database Connection Error**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Run migrations: `npx prisma migrate dev`

**Images Not Loading**
- Check AWS S3 credentials
- Verify bucket permissions
- Check CORS settings on S3

See [TROUBLESHOOTING.md](./docs/TROUBLESHOOTING.md) for more solutions.

---

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Write tests
5. Commit: `git commit -am 'Add feature'`
6. Push: `git push origin feature/your-feature`
7. Submit a Pull Request

See [CONTRIBUTING.md](./docs/CONTRIBUTING.md) for detailed guidelines.

---

## License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

---

## Support

For support, questions, or bug reports:

- **GitHub Issues**: [Create an issue](https://github.com/yourusername/whitelab/issues)
- **Email**: support@whitelab.dev
- **Documentation**: [docs/](./docs/)

---

## Acknowledgments

- Fabric.js for canvas manipulation
- Socket.IO for real-time communication
- Prisma for database ORM
- React and Vite communities

---

## Roadmap

### Version 2.0 (Q3 2024)
- [ ] Voice chat integration
- [ ] Video conferencing
- [ ] Screen sharing
- [ ] Export to PNG/PDF
- [ ] Role-based permissions
- [ ] Advanced collaboration features

### Version 3.0 (Q4 2024)
- [ ] Mobile apps (iOS/Android)
- [ ] AI-powered features
- [ ] Advanced shape recognition
- [ ] Collaborative templates
- [ ] Analytics dashboard

---

**Made with ❤️ by the WhiteLab team**
```

---

## 18. Technology Stack Justification

### Frontend: React + TypeScript + Vite

| Technology | Justification |
|------------|---|
| **React 18+** | Industry-standard UI library with hooks, concurrent rendering, and excellent ecosystem support. Best for complex interactive UIs. |
| **TypeScript** | Type safety prevents runtime errors, improves IDE support, and enhances code maintainability at scale. |
| **Vite 4+** | Modern build tool with instant HMR, superior performance to Webpack, and optimized production builds. |
| **Fabric.js** | Powerful, mature canvas library with object management, transformations, selections, and rich feature set for drawing applications. |
| **Tailwind CSS** | Utility-first CSS framework enabling rapid UI development with consistent design system. |
| **Zustand** | Lightweight state management (alternative to Redux) with minimal boilerplate and excellent TypeScript support. |
| **Socket.IO Client** | Production-ready WebSocket client with automatic reconnection, binary support, and fallback transports. |

### Backend: Node.js + Express + Socket.IO

| Technology | Justification |
|------------|---|
| **Node.js 18+** | JavaScript runtime enabling code sharing with frontend, non-blocking I/O, and excellent async/await support. |
| **Express.js** | Lightweight, battle-tested web framework with strong middleware ecosystem. |
| **Socket.IO 4+** | Production-ready WebSocket library with room management, Redis adapter for horizontal scaling, and fallback support. |
| **Prisma** | Modern ORM with excellent TypeScript support, auto-generated client, and schema-first approach. |
| **PostgreSQL** | Robust relational database with JSON support (JSONB), strong consistency guarantees, and excellent scaling options. |
| **Redis** | High-performance in-memory cache for sessions, pub/sub messaging, and socket.io adapter. Enables horizontal scaling. |
| **Zod** | Type-safe validation with runtime type checking and great error messages. |
| **Winston** | Flexible, powerful logging library with transport support for production observability. |

### DevOps & Deployment

| Technology | Justification |
|------------|---|
| **Docker** | Containerization ensures consistency across development, testing, and production environments. |
| **Docker Compose** | Local development environment mirrors production setup with all services. |
| **GitHub Actions** | Native CI/CD without external dependencies. Excellent integration with GitHub repositories. |
| **AWS S3** | Reliable, scalable object storage for images. Better than direct server storage. |
| **Cloudinary** | CDN-backed image hosting with on-the-fly transformations (optional alternative to S3). |

### Why These Technologies?

1. **Full-Stack JavaScript**: Code sharing, consistent patterns, unified team expertise
2. **Real-Time First**: Socket.IO for WebSockets, Redis for pub/sub distribution
3. **Type Safety**: TypeScript throughout for reliability and maintainability
4. **Scalability**: Horizontal scaling with Redis adapter, stateless backend design
5. **Developer Experience**: Fast tooling (Vite), excellent error messages, great ecosystem
6. **Production Ready**: Proven in production, strong community support, security-focused

### Alternatives Considered

| Component | Alternatives | Why Not Selected |
|-----------|---|---|
| Canvas Library | Konva.js, Paper.js | Fabric.js has better selection/transform handling |
| State Management | Redux, MobX | Zustand simpler for this use case, less boilerplate |
| Real-Time | WebSockets direct | Socket.IO provides reliability and fallbacks |
| ORM | TypeORM, Sequelize | Prisma has better TypeScript support and schema design |
| Build Tool | Webpack, Rollup | Vite faster development experience and HMR |

---

## 19. Security Architecture

### 19.1 Threat Model

```
Threats to Address:
1. Unauthorized party access
2. Malicious file uploads
3. XSS attacks through drawing objects/text
4. DoS attacks on WebSocket
5. Data tampering
6. Information disclosure
7. Session hijacking
8. SQL injection
```

### 19.2 Security Layers

```
Layer 1: Network Security
├─ TLS 1.3 encryption for all connections
├─ CORS policy enforcement
├─ HTTPS only (no HTTP)
└─ CSP (Content Security Policy) headers

Layer 2: Application Security
├─ Input validation (Zod schemas)
├─ Rate limiting (express-rate-limit)
├─ Helmet.js for security headers
├─ CSRF token validation
└─ Authentication (optional JWT)

Layer 3: Data Security
├─ SQL injection prevention (Prisma ORM)
├─ XSS prevention (content sanitization)
├─ Sensitive data encryption (bcrypt for passwords)
└─ No hardcoded secrets

Layer 4: Access Control
├─ Party code validation
├─ Participant authorization
├─ Rate limit per IP/user
└─ Action authorization checks

Layer 5: Storage Security
├─ File upload validation
├─ Virus scanning (optional)
├─ Size limits
├─ Type whitelisting
└─ Secure S3 bucket configuration
```

### 19.3 Input Validation Strategy

```typescript
// All inputs validated with Zod schemas

// Party Code Validation
- Length: exactly 6 characters
- Format: alphanumeric only [A-Z0-9]
- Uniqueness: checked in database

// Drawing Object Validation
- Coordinates: must be numbers, within canvas bounds
- Colors: valid hex format (#RRGGBB)
- Stroke width: 1-50 pixels
- Text: max 1000 characters per object
- References: object IDs must exist

// File Upload Validation
- Size: max 10MB per file
- Type: whitelist [png, jpg, jpeg, gif, webp]
- Dimensions: max 4000x4000 pixels
- Virus scan: optional external service
```

### 19.4 Rate Limiting

```
Endpoints:
- Party creation: 5 per minute per IP
- Party join: 10 per minute per IP
- File upload: 20 per hour per user
- General API: 100 per minute per IP

WebSocket:
- Drawing events: 50 per second per user
- Presence updates: 10 per second per user
- Other events: 5 per second per user

Cleanup: Redis-backed sliding window rate limiter
```

### 19.5 CORS Configuration

```javascript
// Allow only trusted origins
CORS whitelist: [
  'https://whitelab.dev',
  'https://www.whitelab.dev',
  'https://*.whitelab.dev',
  // Development
  'http://localhost:3000',
  'http://localhost:5173'
]

// Credentials allowed
credentials: true

// Methods allowed
methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']

// Headers allowed
allowedHeaders: ['Content-Type', 'Authorization']
```

### 19.6 Environment Variable Management

```
Production Secrets:
- DATABASE_URL (PostgreSQL connection)
- REDIS_URL (Redis connection)
- AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY
- JWT_SECRET (if using authentication)
- SESSION_SECRET (for sessions)
- API_KEY (if external services)

Development:
- Use .env.local (gitignored)
- .env.example has dummy values
- Never commit real secrets

Docker:
- Pass secrets via environment variables
- Use secrets in orchestration (K8s, Docker Compose)
- Never hardcode in Dockerfile
```

### 19.7 Security Checklist

```
Pre-Production Checklist:
☐ Enable HTTPS/TLS on production
☐ Set secure CORS origins
☐ Update all dependencies
☐ Run security audit: npm audit
☐ Enable rate limiting
☐ Configure Redis with password
☐ Set up database backups
☐ Enable database SSL connections
☐ Rotate all API keys and secrets
☐ Set up monitoring and alerting
☐ Configure WAF (Web Application Firewall)
☐ Regular security updates
☐ Penetration testing
☐ Bug bounty program (optional)
```

---

## 20. Scalability Strategy

### 20.1 Horizontal Scaling Architecture

```
Current (Single Server):
┌─────────────────────┐
│   Load Balancer     │
└────────────┬────────┘
             │
    ┌────────┴────────┐
    │                 │
┌───▼──────┐  ┌──────▼──┐
│Server 1  │  │ Server 2 │
│(Port:    │  │(Port:    │
│3001)     │  │3001)     │
└─────┬────┘  └────┬─────┘
      │            │
   ┌──┴────────────┴──┐
   │  Redis Adapter   │
   │  (Pub/Sub Bus)   │
   └──────────────────┘
         │
    ┌────┴────────────────┐
    │                     │
┌───▼──────┐  ┌──────────▼─┐
│PostgreSQL│  │Redis Cache │
│          │  │  & Sessions│
└──────────┘  └────────────┘
```

### 20.2 Scaling Capabilities

#### Database Scaling
```
Current: Single PostgreSQL instance
↓
Phase 1: Read replicas for queries
↓
Phase 2: Connection pooling with PgBouncer
↓
Phase 3: Sharding by party_id
↓
Phase 4: Managed service (AWS RDS Multi-AZ)
```

#### Cache Scaling
```
Current: Single Redis instance
↓
Phase 1: Redis Cluster mode
↓
Phase 2: AWS ElastiCache managed cluster
↓
Phase 3: Distributed cache with TTL policies
```

#### Backend Scaling
```
Current: Single Node.js instance
↓
Phase 1: Docker Compose multi-container
↓
Phase 2: Docker Swarm (local orchestration)
↓
Phase 3: Kubernetes cluster (cloud)
↓
Phase 4: Multi-region deployment
```

### 20.3 Performance Optimization

#### Client-Side
```
- Lazy loading components (React.lazy)
- Code splitting with Vite
- Image optimization (WebP, CDN)
- Canvas rendering optimization (Fabric.js)
- Request debouncing/throttling
- Local caching (IndexedDB)
```

#### Server-Side
```
- Connection pooling (PgBouncer)
- Query optimization with indexes
- Caching with Redis
- Event buffering for high load
- Gzip compression
- HTTP/2 support
```

#### Network
```
- CDN for static assets
- WebSocket compression
- Message batching
- Payload optimization
```

### 20.4 Capacity Planning

#### Current Capacity (Single Server)
```
- Concurrent WebSocket connections: 500-1000
- Concurrent parties: 50-100
- Max participants per party: 10
- Estimated DAU: 1000-5000
- Data per party (board_objects): ~1MB
```

#### Target Capacity (Production Ready)
```
- Concurrent WebSocket connections: 10,000+
- Concurrent parties: 1000+
- Max participants per party: 10
- Estimated DAU: 100,000+
- Total database size: 100GB+
- Event throughput: 10,000 events/sec
```

### 20.5 Monitoring & Alerting

```
Key Metrics to Monitor:
- WebSocket connection count
- Message throughput (events/sec)
- Average latency (p50, p95, p99)
- CPU utilization (server)
- Memory utilization
- Database connection pool
- Redis memory usage
- Error rate (4xx, 5xx)
- Party creation rate
- Active parties over time

Alerting Thresholds:
- CPU > 80%: Scale up
- Memory > 85%: Investigate leak
- Error rate > 5%: Alert
- Latency p99 > 500ms: Alert
- Connection pool > 90%: Scale up
```

---

## 21. Deployment Architecture

### 21.1 Deployment Options

#### Option 1: AWS (Recommended for Production)

```
┌─────────────────────────────────────────┐
│        AWS Infrastructure               │
├─────────────────────────────────────────┤
│  CloudFront (CDN)                       │
│         ↓                               │
│  ┌─────────────────────────────────┐   │
│  │  S3 (Static Assets)             │   │
│  │  - React build output           │   │
│  │  - Images and GIFs              │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ALB (Application Load Balancer)       │
│         ↓                               │
│  ┌─────────────────────────────────┐   │
│  │  ECS Cluster (Backend)          │   │
│  │  - Task: Express App            │   │
│  │  - Task: Socket.IO Server       │   │
│  │  - Auto-scaling group (2-10)    │   │
│  └─────────────────────────────────┘   │
│         ↓                               │
│  ┌──────────────┐  ┌──────────────┐   │
│  │ RDS/Aurora   │  │ ElastiCache  │   │
│  │ (PostgreSQL) │  │ (Redis)      │   │
│  └──────────────┘  └──────────────┘   │
│                                         │
│  CloudWatch (Monitoring)               │
│  SNS (Alerts)                          │
└─────────────────────────────────────────┘
```

#### Option 2: GCP (Alternative)

```
- Cloud Run (Backend)
- Cloud SQL (PostgreSQL)
- Memorystore (Redis)
- Cloud Storage (Images)
- Firebase Hosting (Frontend)
- Cloud Load Balancing
```

#### Option 3: Heroku (Simple/Small Scale)

```
- Heroku Dynos (Backend)
- Heroku Postgres
- Heroku Redis
- GitHub integration
- Automatic deployments
```

### 21.2 CI/CD Pipeline

```mermaid
graph LR
    A["Git Push"] --> B["GitHub Actions"]
    B --> C{Branch?}
    C -->|develop| D["Build & Test"]
    C -->|main| E["Build & Test"]
    
    D --> F["Deploy to Staging"]
    E --> G["Deploy to Production"]
    
    F --> H["Run E2E Tests"]
    G --> I["Health Check"]
    
    H --> J{Tests Pass?}
    I --> K{Health OK?}
    
    J -->|No| L["Rollback Staging"]
    K -->|No| M["Rollback Production"]
    
    J -->|Yes| N["Notify Team"]
    K -->|Yes| O["Notify Team"]
```

### 21.3 Environment Configuration

#### Development
```
- Docker Compose
- Local PostgreSQL
- Local Redis
- No authentication
- Verbose logging
- Hot reload enabled
```

#### Staging
```
- AWS ECS (1 instance)
- AWS RDS PostgreSQL
- AWS ElastiCache Redis
- GitHub Actions deployment
- Production-like configuration
- HTTPS enabled
```

#### Production
```
- AWS ECS (2-10 instances)
- AWS RDS Multi-AZ
- AWS ElastiCache cluster
- Blue-Green deployments
- HTTPS/TLS required
- All monitoring enabled
- Rate limiting active
```

### 21.4 Database Migrations

```
Strategy: Blue-Green Migrations

1. Create new database with schema
2. Run initial migration
3. Set up replication from old to new
4. Verify data consistency
5. Switch application to new database
6. Keep old database as backup
7. Decommission after 24 hours

Tools:
- Prisma migrations
- Zero-downtime migrations
- Automated backups
```

### 21.5 Rollback Strategy

```
Automated Rollback Triggers:
- Health check fails for 30 seconds
- Error rate > 10%
- Latency p99 > 2s
- Manual trigger by ops

Rollback Process:
1. Stop new deployment
2. Route traffic to previous version
3. Validate health
4. Notify team
5. Post-mortem analysis

Backup Duration: 7 days
```

---

## 22. Future Enhancements

### Phase 2: Advanced Collaboration (Q3 2024)

#### Voice & Video Integration
```
- WebRTC for peer-to-peer audio/video
- Jitsi Meet embedded (optional)
- Screen sharing support
- Recording capability (optional)
- Speaker indicators on canvas
```

#### Enhanced Permissions
```
- Role-based access control (RBAC)
- Read-only guests
- Edit permissions per object
- View-only mode
- Admin capabilities
```

#### Real-Time Presence
```
- Improved cursor tracking
- Typing indicators
- Active selection visibility
- User activity timeline
```

### Phase 3: Advanced Features (Q4 2024)

#### Export & Sharing
```
- Export as PNG/PDF
- Export as SVG
- Generate shareable links
- Public viewing mode
- Screenshot creation
```

#### AI Integration
```
- Shape recognition from drawings
- Text recognition (OCR)
- Smart suggestions
- Auto-layout suggestions
- Template library
```

#### Mobile Applications
```
- iOS app (React Native / Swift)
- Android app (React Native / Kotlin)
- Offline support
- Mobile-optimized UI
- Touch gestures support
```

### Phase 4: Enterprise Features (2025)

#### Analytics & Reporting
```
- Board activity analytics
- Team collaboration metrics
- Usage statistics
- Export reports
- Activity audit logs
```

#### Advanced Security
```
- SSO integration (Google, GitHub)
- SAML support
- Two-factor authentication (2FA)
- Encryption at rest
- Compliance certifications (SOC 2, HIPAA)
```

#### Integrations
```
- Slack integration
- GitHub integration
- Jira integration
- Webhook support
- REST API for automation
```

#### Self-Hosted Option
```
- Docker deployment
- Kubernetes manifests
- On-premise support
- License management
- Support SLA
```

### Technical Debt & Refactoring

```
Q4 2024:
- Code coverage to 90%
- Performance optimization
- Documentation updates
- Accessibility improvements (WCAG AA)
- Security audit & penetration testing

Q1 2025:
- Migrate to Monorepo (Nx or Turborepo)
- Implement feature flags (LaunchDarkly)
- Advanced logging (ELK stack)
- Distributed tracing (OpenTelemetry)
- Cost optimization review
```

---

## 23. Appendix: Quick Reference

### Key Metrics

| Metric | Target | Current |
|--------|--------|---------|
| Drawing Latency | <50ms | N/A |
| Broadcast Latency | <100ms | N/A |
| Page Load Time | <2s | N/A |
| Uptime | 99.5% | N/A |
| Error Rate | <0.1% | N/A |

### Environment Variables

**Frontend (.env.local)**
```
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3001
VITE_ENV=development
```

**Backend (.env.local)**
```
DATABASE_URL=postgresql://user:pass@localhost:5432/whitelab
REDIS_URL=redis://localhost:6379
NODE_ENV=development
PORT=3000
SOCKET_PORT=3001
```

### Useful Commands

```bash
# Frontend
npm run dev                     # Development server
npm run build                   # Production build
npm run test                    # Run tests
npm run lint                    # Linting

# Backend
npm run dev                     # Development server
npm run build                   # Production build
npm run test                    # Run tests
npx prisma migrate dev          # Database migrations
npx prisma studio              # Database GUI

# Docker
docker-compose up              # Start all services
docker-compose down            # Stop all services
docker-compose logs            # View logs
```

---

## 24. Conclusion

WhiteLab is architected as a **production-ready, scalable, real-time collaborative platform** with:

✅ **Modern Tech Stack**: React, Node.js, Socket.IO, PostgreSQL, Redis
✅ **Scalable Design**: Horizontal scaling with Redis adapter
✅ **Real-Time Architecture**: WebSocket-based event system
✅ **Security First**: TLS, input validation, rate limiting
✅ **Developer Experience**: TypeScript, Docker, CI/CD
✅ **Monitoring Ready**: Logging, metrics, alerting

This architecture supports the current features while providing a clear path for future enhancements including voice/video, enterprise security, and AI integration.

---

**Document Version**: 1.0
**Last Updated**: 2024
**Status**: Production Ready
