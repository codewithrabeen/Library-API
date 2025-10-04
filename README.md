# 📚 Library API

A simple Node.js + Express + MongoDB API for managing books.

## 🚀 Features
- Connects to MongoDB  
- Middleware for logging requests  
- RESTful book routes (`/books`)  
- JSON request handling  

## 🛠 Tech Stack
Node.js • Express.js • MongoDB (Mongoose)

## 📂 Structure
index.js # Entry point
db.js # MongoDB connection
logger.js # Request logger middleware
routes/books.js # Book routes


## ▶️ Usage
```bash
# Clone repo
git clone https://github.com/codewithrabeen/library-api.git
cd library-api

# Install dependencies
npm install

# Set environment variables
echo "MONGO_URI=your-mongodb-uri" > .env

# Start server
npm start

Server runs at http://localhost:7000

##  API Endpoints

➤ Get all books

GET /books
Response:

[
  {
    "_id": "65123abc456def7890123456",
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "year": 1988
  }
]

➤ Add a new book

POST /books
Request:

{
  "title": "Atomic Habits",
  "author": "James Clear",
  "year": 2018
}


Response:

{
  "message": "Book added successfully",
  "book": {
    "_id": "65123abc456def7890123457",
    "title": "Atomic Habits",
    "author": "James Clear",
    "year": 2018
  }
}

➤ Get a book by ID

GET /books/:id

➤ Update a book

PUT /books/:id
Request:

{
  "title": "Atomic Habits (Updated Edition)",
  "author": "James Clear",
  "year": 2023
}

➤ Delete a book

DELETE /books/:id
Response:

{ "message": "Book deleted successfully" }
