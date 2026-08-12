# Express and React Mongoose References

This project demonstrates how to set up two Mongoose schemas (User and Post) where one references the other, and how to populate that reference on a React frontend.

## Folder Structure
- `backend/`: Express.js server and Mongoose models
- `frontend/`: React frontend created with Vite

## Prerequisites
- Node.js installed
- MongoDB installed locally and running on default port `27017`

## How to Run Backend
1. `cd backend`
2. `npm install`
3. `node server.js`
The server will start on `http://localhost:5000`

## How to Run Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
The React application will open in your browser (usually port 5173 or similar).

## Usage
1. First, create a User using the first form.
2. An alert will pop up showing the created User's Object ID, and the ID will automatically fill into the next form.
3. Create a Post using the second form.
4. The list at the bottom will automatically update and display the post, populating the author's name and email!
