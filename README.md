# FindIt – Lost and Found Platform

## 1. Project Overview

FindIt is a MERN-stack web application designed to help people report lost and found belongings and connect with potential finders.

Users can create accounts, report lost or found items, upload images, search listings and identify potential matches between lost and found reports.

## 2. Features

- User registration and login using JWT authentication.
- Report lost and found items.
- Upload item images using Cloudinary.
- Browse lost and found listings.
- Search items by name, description and location.
- Filter items by category and location.
- View and manage personal reports.
- Delete personal reports.
- Automatic matching between lost and found items using a similarity score.
- Contact potential finders through Gmail Compose.
- Mark recovered items as resolved.
- Protected backend APIs and ownership-based authorization.

## 3. Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Bootstrap, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Token, bcryptjs |
| Image Upload | Cloudinary |
| API Communication | Axios |
| Version Control | Git, GitHub |

## 4. Project Architecture

The application follows a client-server architecture.

- **Frontend:** React application responsible for the user interface and user interactions.
- **Backend:** Node.js and Express.js provide REST APIs and application logic.
- **Database:** MongoDB stores user accounts and item reports.
- **Image Storage:** Cloudinary stores uploaded item images.

### Application Flow

1. Users interact with the React frontend.
2. Axios sends requests to the Express backend.
3. Backend routes and controllers process requests.
4. Mongoose communicates with MongoDB.
5. The backend returns responses to the frontend.

## 5. Repository Links

- Frontend: (https://github.com/VedikaKadam44/FindIt/tree/main/frontend)
- Backend: (https://github.com/VedikaKadam44/FindIt/tree/main/backend)

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Cloudinary account
- Git

### Backend Setup

Clone the backend repository:

```bash
git clone (https://github.com/VedikaKadam44/FindIt/tree/main/backend)
cd FindIt-Backend
npm install
```

Create a `.env` file using the environment variable names required by your backend configuration.

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Clone the frontend repository:

```bash
git clone (https://github.com/VedikaKadam44/FindIt/tree/main/frontend)
cd FindIt-Frontend
npm install
```

Configure the frontend API URL and Cloudinary settings as required by your project.

Start the frontend:

```bash
npm start
```

## 7. Testing

The following major workflows were tested manually:

- User registration and login.
- Authentication-protected item reporting.
- Lost and found item creation.
- Image uploads.
- Search and filtering.
- Personal report retrieval.
- Item deletion with ownership validation.
- Lost and found matching.
- Contact Finder functionality.
- Marking lost items as resolved.

## 8. Screenshots and Demonstration

<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/cc410bd5-fdba-4513-b100-753789425e31" />
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/b47330d6-98a3-4130-80db-6e29657535f2" />
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/5feb4baa-28a6-4aec-b879-b26808fe576a" />


## 9. Known Limitations

- Matching scores indicate similarity and do not guarantee that two reports refer to the same physical item.
- Contact Finder opens Gmail Compose; the user must send the email manually.
- The application requires valid database and image-hosting configuration.


