# Cars Dealership (Full-Stack Capstone)

Dealership branches with reviews, built as microservices:

- `server/`: Django (auth, car makes/models, proxy to the services below), SQLite
- `server/frontend/`: React components and static About/Contact pages
- `database/`: Node/Express + MongoDB dealer and review service
- `sentiment/`: Flask sentiment analyzer
- `.github/workflows/ci.yml`: GitHub Actions lint

## Run locally
```
docker run -d -p 27017:27017 mongo
cd database && npm install && node server.js        # :3030
cd sentiment && pip install -r requirements.txt && python app.py   # :5050
cd server && pip install -r requirements.txt && python manage.py migrate \
  && python manage.py createsuperuser && python manage.py runserver  # :8000
```
Set `BACKEND_URL` and `SENTIMENT_URL` to override the service addresses.

## Deploy
`docker build -t dealership server/`, push to your registry, then
`kubectl apply -f deployment.yaml` or deploy the image on IBM Cloud Code Engine.
