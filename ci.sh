echo "Lancement du CI..."

# Backend
if [ -d "backend" ]; then
  echo "Backend"
  cd backend

  npm install || exit 1

  if [ -d "tests" ]; then
    npm test || exit 1
  fi

  cd ..
fi

# Frontend
if [ -d "frontend" ]; then
  echo "Frontend"
  cd frontend

  npm install || exit 1

  cd ..
fi

echo "CI terminé avec succès"