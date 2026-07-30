.PHONY: help setup dev build test lint format clean docker-up docker-down db-migrate db-seed

# Default target
help:
	@echo "WhiteLab - Make Commands"
	@echo "========================"
	@echo ""
	@echo "Setup:"
	@echo "  make setup          Install dependencies and setup environment"
	@echo "  make dev            Start development environment"
	@echo ""
	@echo "Building:"
	@echo "  make build          Build for production"
	@echo "  make build-client   Build frontend only"
	@echo "  make build-server   Build backend only"
	@echo ""
	@echo "Testing & Quality:"
	@echo "  make test           Run all tests"
	@echo "  make lint           Run linter"
	@echo "  make format         Format code with Prettier"
	@echo ""
	@echo "Database:"
	@echo "  make db-migrate     Run Prisma migrations"
	@echo "  make db-seed        Seed database"
	@echo "  make db-studio      Open Prisma Studio"
	@echo ""
	@echo "Docker:"
	@echo "  make docker-up      Start Docker containers"
	@echo "  make docker-down    Stop Docker containers"
	@echo "  make docker-logs    View Docker logs"
	@echo ""
	@echo "Utilities:"
	@echo "  make clean          Clean build artifacts and node_modules"
	@echo "  make install        Install dependencies"
	@echo ""

# Setup
setup:
	@bash scripts/setup.sh

install:
	npm install
	cd client && npm install && cd ..
	cd server && npm install && cd ..
	cd shared && npm install && cd ..

# Development
dev:
	npm run dev

dev-client:
	cd client && npm run dev

dev-server:
	cd server && npm run dev

# Building
build:
	npm run build

build-client:
	cd client && npm run build

build-server:
	cd server && npm run build

# Testing & Quality
test:
	npm test

test-client:
	cd client && npm test

test-server:
	cd server && npm test

lint:
	npm run lint

format:
	npm run format

# Database
db-migrate:
	cd server && npx prisma migrate dev

db-seed:
	cd server && npm run seed

db-studio:
	cd server && npx prisma studio

db-reset:
	cd server && npx prisma migrate reset

# Docker
docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

docker-logs:
	docker-compose logs -f

docker-build:
	docker-compose build

docker-restart:
	docker-compose restart

# Utilities
clean:
	rm -rf node_modules dist build coverage
	cd client && rm -rf node_modules dist build coverage && cd ..
	cd server && rm -rf node_modules dist build coverage && cd ..
	cd shared && rm -rf node_modules dist build coverage && cd ..

clean-logs:
	rm -rf logs *.log

clean-cache:
	rm -rf .cache .vite .turbo

clean-all: clean clean-logs clean-cache
	echo "Cleaned all build artifacts, logs, and caches"

# Git
git-status:
	git status

git-reset:
	git clean -fd
	git reset --hard

# Help
help-env:
	@echo "Environment Variables Setup"
	@echo "============================"
	@echo ""
	@echo "Frontend (.env.local):"
	@echo "  VITE_API_URL=http://localhost:3000"
	@echo "  VITE_SOCKET_URL=http://localhost:3001"
	@echo ""
	@echo "Backend (.env.local):"
	@echo "  DATABASE_URL=postgresql://user:pass@localhost/whitelab"
	@echo "  REDIS_URL=redis://localhost:6379"
	@echo "  NODE_ENV=development"
	@echo "  PORT=3000"
	@echo "  SOCKET_PORT=3001"
	@echo ""

# Default
.DEFAULT_GOAL := help
