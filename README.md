# Real-Time Contact Support Dashboard

Run the frontend:

1. `npm install`
2. `npm run api` (starts json-server on port 4000)
3. `npm start` (starts React app via parcel on port 3000)

Mock API (db.json example):

```json
{
  "messages": []
}
```

Endpoints used:
- GET /messages
- POST /messages
- PATCH /messages/:id
- DELETE /messages/:id

This project demonstrates axios interceptors to show a loader and globally catch errors.
