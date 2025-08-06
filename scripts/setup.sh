#!/bin/bash

# Create necessary directories
mkdir -p scripts

echo "Setting up AetherFlow development environment..."

# Backend setup
echo "Setting up backend..."
cd backend
if [ ! -d "venv" ]; then
  echo "Creating virtual environment..."
  python -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
echo "Backend setup complete!"
cd ..

# Frontend setup
echo "Setting up frontend..."
cd frontend
npm install
# or use pnpm if available
# command -v pnpm >/dev/null 2>&1 && pnpm install || npm install
echo "Frontend setup complete!"
cd ..

echo "AetherFlow setup complete! You can now run:"
echo "- Backend: cd backend && source venv/bin/activate && python -m aetherflow.main"
echo "- Frontend: cd frontend && npm run dev"
echo "- Or use Docker Compose: docker-compose up -d"
