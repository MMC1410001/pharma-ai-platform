#!/bin/bash
git checkout dev 
echo "✔️ Checked out dev branch!"
echo "✔️ Pulling now..."
if git pull origin dev; then
    echo "✔️ Successfully pulled latest changes."
else
    echo "❌ Pull failed due to local changes. Please commit or stash your changes."
    exit 1
fi


echo "✔️ About to build!"
docker-compose -f dev-docker-compose.yml up --build -d