# Student Management System Frontend

A modern, responsive frontend for the Student Management System built with HTML, CSS, and JavaScript.

## Features

- **Authentication**: Login and Register functionality
- **Student Management**: Add, view, edit, and delete students
- **Teacher Management**: Add, view, edit, and delete teachers  
- **Attendance Management**: Mark student attendance with date and status
- **Responsive Design**: Works on desktop and mobile devices

## Setup Instructions

1. Make sure your Flask backend is running on `http://localhost:5000`
2. Open `index.html` in your web browser
3. Register a new admin account or login with existing credentials

## Usage

### Login/Register
- Use the login form to access the system
- New users can register using the register form
- Email must be a Gmail or Yahoo address (as per backend validation)

### Dashboard Navigation
- **Students**: Manage student records (CRUD operations)
- **Teachers**: Manage teacher records (CRUD operations)  
- **Attendance**: Mark daily attendance for students

### Student Management
- View all students in a table format
- Add new students using the "Add Student" button
- Edit existing students by clicking the "Edit" button
- Delete students by clicking the "Delete" button

### Teacher Management
- View all teachers in a table format
- Add new teachers using the "Add Teacher" button
- Edit existing teachers by clicking the "Edit" button
- Delete teachers by clicking the "Delete" button

### Attendance Management
- Select a student from the dropdown
- Choose the date (defaults to today)
- Select attendance status (Present/Absent)
- Submit to mark attendance

## API Integration

The frontend connects to your Flask backend using the following endpoints:

- `POST /login` - User authentication
- `POST /register` - User registration
- `GET /students` - Fetch all students
- `POST /students` - Add new student
- `PUT /students/{id}` - Update student
- `DELETE /students/{id}` - Delete student
- `GET /teachers` - Fetch all teachers
- `POST /teachers` - Add new teacher
- `PUT /teachers/{id}` - Update teacher
- `DELETE /teachers/{id}` - Delete teacher
- `POST /attendance` - Mark attendance

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes

- The frontend uses localStorage to persist authentication tokens
- All API calls include proper error handling and user feedback
- The interface is fully responsive and mobile-friendly
- No backend changes are required - the frontend works with your existing API