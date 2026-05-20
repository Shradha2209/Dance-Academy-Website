# Dance Academy Website

## Overview

Dance Academy Website is a full-stack web application developed for managing a dance academy's online presence. The platform allows users to explore dance courses, register for classes, contact the academy, and submit inquiries. It also includes a backend system for storing user registrations and contact form data in a database.

The project demonstrates end-to-end web development by integrating a responsive frontend with a Node.js and MongoDB backend, making it suitable for educational institutions or small businesses that want to manage enrollments digitally.

---

## Features

### User Features
- Home page with academy introduction
- About page with academy details
- Services and dance course information
- Contact form for inquiries
- Student registration form
- Responsive design for all screen sizes

### Backend Features
- Form data collection and validation
- Registration data storage in MongoDB
- Contact message storage
- RESTful server architecture

### Admin Benefits
- Centralized storage of student registrations
- Easy management of inquiries
- Structured database records

---

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap
- EJS (Embedded JavaScript Templates)

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Development Tools
- Git
- GitHub
- Visual Studio Code

---

## Project Structure

```text
Dance-Academy-Website/
│
├── static/                     # CSS, JavaScript, images
│   ├── style.css
│   └── images/
│
├── views/                      # EJS templates
│   ├── index.ejs
│   ├── about.ejs
│   ├── contact.ejs
│   └── layout.ejs
│
├── models/                     # Mongoose schemas
│   ├── Contact.js
│   └── Registration.js
│
├── app.js                      # Main server file
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

## Key Pages

- **Home Page** – Introduction and featured dance classes
- **About Page** – Information about the academy and instructors
- **Courses Page** – Details of available dance styles
- **Contact Page** – Inquiry form for visitors
- **Registration Page** – Student enrollment form

---

## How It Works

1. Users visit the website and explore dance courses.
2. Interested students fill out the registration form.
3. Visitors can submit questions through the contact form.
4. The Express server processes the submitted data.
5. MongoDB stores registration and inquiry details.
6. Academy administrators can access and manage stored data.

---

## Quick Start

### Prerequisites

- Node.js 16+
- npm
- MongoDB Atlas account or local MongoDB
- Git

---

## 1. Clone Repository

```bash
git clone https://github.com/Shradha2209/Dance-Academy-Website.git
cd Dance-Academy-Website
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Configure MongoDB

Create a `.env` file (optional) or update the MongoDB connection string in `app.js`:

```env
MONGO_URI=your_mongodb_connection_string
PORT=8000
```

---

## 4. Start the Application

```bash
node app.js
```

If `nodemon` is installed:

```bash
nodemon app.js
```

---

## 5. Open in Browser

```text
http://localhost:8000
```

---

## Dependencies Used

- Express
- Mongoose
- EJS
- Body-Parser

---

## Database Collections

### Contacts
Stores inquiry form submissions:
- Name
- Email
- Phone Number
- Message

### Registrations
Stores student enrollment details:
- Name
- Age
- Dance Style
- Batch Timing
- Contact Information

---

## API Workflow

```text
User Form Submission
        ↓
Express Route Handler
        ↓
Mongoose Schema Validation
        ↓
MongoDB Database Storage
        ↓
Success Response
```

---

## Future Enhancements

- Admin dashboard for managing registrations
- Payment gateway integration
- Email notifications
- Student login portal
- Attendance tracking
- Online class scheduling

---

## Learning Outcomes

This project demonstrates knowledge of:

- Full-stack web development
- Server-side rendering with EJS
- Form handling and validation
- MongoDB database integration
- MVC-based project structure
- Responsive web design

---

## Deployment Options

The application can be deployed using:

- Render
- Railway
- AWS EC2
- MongoDB Atlas

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## License

This project is intended for educational and learning purposes.

---

## Author

Developed by Shradha.
