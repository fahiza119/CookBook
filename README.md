# CookBook

A full-stack recipe management web application that allows users to discover, create, manage and share their favourite recipes. Built using the MERN stack, CookBook provides a responsive user interface, secure authentication, recipe image uploads and role-based access for users and administrators.

## Live Demo

[CookBook – Live Website](https://cook-book-murex-pi.vercel.app)

## Features

### User

- Register and log in securely.
- Browse all available recipes.
- View detailed recipe information.
- Create and publish personal recipes.
- Upload recipe images.
- Edit and delete their own recipes.
- Add recipes to favourites.
- View and manage favourite recipes.
- View recipes created by their account.

### Admin

- Access a dedicated Admin Dashboard.
- View registered users.
- Manage users.
- View all recipes.
- Manage recipes.
- Monitor application content.

## Tech Stack

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Image Storage

- Cloudinary
- Multer

## Key Functionalities

### Authentication and Authorization

- JWT-based authentication.
- Secure password hashing using bcryptjs.
- Protected routes for authenticated users.
- Role-based access control for Admin and User.
- Persistent login sessions using localStorage.

### Recipe Management

- Create, read, update and delete recipes.
- Organize recipes by categories.
- Store ingredients and cooking instructions.
- Upload and manage recipe images.
- Display detailed recipe information.

### Image Upload

- Upload recipe images directly from the application.
- Store images in Cloudinary.
- Retrieve and display images using Cloudinary URLs.
- Validate image file types and file sizes.

### Favorites Management

- Add recipes to favourites.
- Remove recipes from favourites.
- View saved favourite recipes.

## Responsiveness

- Responsive design for desktop, tablet and mobile devices.
- Flexible layouts and navigation.
- Mobile-friendly forms and recipe cards.
- Consistent user experience across screen sizes.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/fahiza119/CookBook.git

cd CookBook
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend folder and configure the environment variables.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

The backend runs on the configured server port.

## Environment Variables

### Backend Configuration

Create a `.env` file inside the backend folder:

```env
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

CLIENT_URL=your_vercel_domain
```

### Frontend Configuration

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:3000/api
```

For production deployment, configure the frontend API URL to point to your deployed backend.

**Note:** Replace the example values with your actual credentials. Never commit `.env` files or expose database credentials, API keys or JWT secrets in a public repository.

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Image Storage: Cloudinary

## Project Structure

```text
CookBook/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
└── README.md
```

## Future Improvements

- Advanced recipe search and filtering.
- Pagination for recipe listings.
- User reviews and ratings.
- Recipe sharing functionality.
- Improved recipe recommendations.
- Additional analytics in the Admin Dashboard.

## Author

Ayishathul Fahiza.P

## Conclusion

CookBook is a full-stack MERN application developed to provide a convenient platform for managing and discovering recipes. The project demonstrates practical implementation of frontend and backend development, REST API integration, database management, authentication, authorization, cloud image storage and application deployment.
