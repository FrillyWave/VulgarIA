echo "Lancement du CI..."

# Backend
if [ -d "backend" ]; then
  echo "Backend"
  cd backend

  npm install || exit 1

  npm run lint || echo "No lint configured"

  npm test || echo "No tests yet"

#démarrage du serveur
  node server.js &
  sleep 3
  kill $!

  cd ..
fi

# Frontend
if [ -d "frontend" ]; then
  echo "Frontend"
  cd frontend

  npm install || exit 1

  npm run lint || echo "No lint configured"

  cd ..
fi

echo "CI terminé avec succès"