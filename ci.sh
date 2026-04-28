echo "Lancement du CI..."

# Backend
if [ -d "backend" ]; then
  echo "Backend"
  cd backend

  if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt
  fi

  if [ -d "tests" ]; then
    echo "Tests backend"
    pytest || exit 1
  fi

  cd ..
fi

# Frontend
if [ -d "frontend" ]; then
  echo "Frontend"
  cd frontend

  if [ -f "package.json" ]; then
    npm install
  fi

  cd ..
fi

echo "CI terminé avec succès"