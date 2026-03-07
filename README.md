# Student Management System

A comprehensive full-stack web application for managing students, teachers, and attendance records in an educational institution. Built with Flask (Python) backend and Next.js (React/TypeScript) frontend.

## 🚀 Features

### Admin Authentication
- Secure login and registration for administrators
- JWT-based authentication with automatic token management
- Protected routes requiring authentication

### Student Management
- Add, view, update, and delete student records
- Student information includes: name, email, age, and department
- Email validation and duplicate prevention

### Teacher Management
- Complete CRUD operations for teacher records
- Teacher details: name, email, age, and subject specialization
- Data validation and integrity checks

### Attendance Tracking
- Mark daily attendance for students (present/absent)
- View attendance records by student and date
- Prevent duplicate attendance entries for the same day
- Edit and delete attendance records

### User Interface
- Modern, responsive design with Tailwind CSS
- Intuitive navigation with tabbed interface
- Real-time form validation and error handling
- Mobile-friendly layout

## 🛠️ Technology Stack

### Backend
- **Framework**: Flask 2.x
- **Database**: MySQL (via SQLAlchemy)
- **Authentication**: Flask-JWT-Extended
- **Password Hashing**: Flask-Bcrypt
- **Data Validation**: Marshmallow
- **CORS**: Flask-CORS
- **Deployment**: PythonAnywhere

### Frontend
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📁 Project Structure

```
student_management_system/
├── Backend/
│   ├── app.py                 # Main Flask application
│   ├── requirements.txt       # Python dependencies
│   └── src/
│       ├── __init__.py        # Flask app factory
│       ├── extentions.py      # Flask extensions setup
│       ├── models/            # SQLAlchemy models
│       │   ├── admin.py
│       │   ├── student.py
│       │   ├── teacher.py
│       │   └── attendance.py
│       ├── routes/            # API endpoints
│       │   ├── auth.py
│       │   ├── student.py
│       │   ├── teacher.py
│       │   └── attendance.py
│       └── schemas/           # Data validation schemas
│           ├── auth_schema.py
│           ├── student_scema.py
│           ├── teachers_schema.py
│           └── attendance_schema.py
└── frontend/
    ├── package.json           # Node.js dependencies
    ├── next.config.mjs        # Next.js configuration
    ├── tailwind.config.ts     # Tailwind CSS config
    ├── tsconfig.json          # TypeScript config
    ├── vercel.json            # Vercel deployment config
    └── src/
        ├── app/
        │   ├── globals.css    # Global styles
        │   ├── layout.tsx     # Root layout
        │   ├── page.tsx       # Login/Register page
        │   └── dashboard/
        │       └── page.tsx   # Main dashboard
        ├── components/        # React components
        │   ├── attendance/
        │   │   └── AttendanceManager.tsx
        │   ├── students/
        │   │   └── StudentList.tsx
        │   └── teachers/
        │       └── TeacherList.tsx
        ├── lib/
        │   └── api.ts         # API client configuration
        └── types/
            └── index.ts       # TypeScript type definitions
```

## 🔧 Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 18+
- MySQL database
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student_management_system/Backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Database Configuration**
   - Update the database URI in `src/__init__.py`:
   ```python
   app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://username:password@localhost/db_name'
   ```
   - Create the database tables:
   ```python
   # Uncomment the db.create_all() line in src/__init__.py temporarily
   with app.app_context():
       db.create_all()
   ```

5. **Run the backend**
   ```bash
   python app.py
   ```
   The API will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd ../frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - Create `.env.local` file:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

## 🚀 Deployment

### Backend (PythonAnywhere)
1. Upload the `Backend` folder to PythonAnywhere
2. Install dependencies: `pip install -r requirements.txt`
3. Configure the database URI in `__init__.py`
4. Set up WSGI configuration for Flask app
5. The API will be available at your PythonAnywhere domain

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variable: `NEXT_PUBLIC_API_URL=https://your-pythonanywhere-domain.com/api`
3. Deploy automatically on push

## 📡 API Endpoints

### Authentication
- `POST /api/login` - Admin login
- `POST /api/register` - Admin registration

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Add new student
- `PUT /api/students/<id>` - Update student
- `DELETE /api/students/<id>` - Delete student

### Teachers
- `GET /api/teachers` - Get all teachers
- `POST /api/teachers` - Add new teacher
- `PUT /api/teachers/<id>` - Update teacher
- `DELETE /api/teachers/<id>` - Delete teacher

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance/<student_id>/<date>` - Get attendance by student and date
- `PUT /api/attendance/<id>` - Update attendance record
- `DELETE /api/attendance/<id>` - Delete attendance record

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Include `Authorization: Bearer <token>` header in requests to protected endpoints
- Tokens are automatically managed by the frontend
- Invalid/expired tokens redirect users to login

## 📊 Database Schema

### Admin Table
```sql
CREATE TABLE admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(200) NOT NULL,
    image VARCHAR(200)
);
```

### Students Table
```sql
CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INT NOT NULL,
    department VARCHAR(100) NOT NULL
);
```

### Teachers Table
```sql
CREATE TABLE teachers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INT NOT NULL,
    subject VARCHAR(100) NOT NULL
);
```

### Attendance Table
```sql
CREATE TABLE attendances (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    date DATE NOT NULL,
    is_present BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (student_id) REFERENCES students(id)
);
```

## 🧪 Data Validation

### Student Schema
- Name: Required string
- Email: Required valid email
- Age: Required integer
- Department: Required string

### Teacher Schema
- Name: Required string
- Email: Required valid email
- Age: Required integer
- Subject: Required string

### Attendance Schema
- Student ID: Required integer (must exist)
- Date: Optional date (defaults to today)
- Status: Required ('present' or 'absent')
- Prevents duplicate entries for same student/date

### Auth Schema
- Email: Required (gmail.com or yahoo.com)
- Password: Required (6-8 characters)
- Validates admin existence

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark/Light Mode Ready**: Built with Tailwind for easy theming
- **Loading States**: Visual feedback for API calls
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time client-side validation
- **Navigation**: Intuitive tab-based navigation
- **Icons**: Lucide React icons for better visual hierarchy

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- CORS protection
- Input validation and sanitization
- SQL injection prevention via SQLAlchemy
- XSS protection via React

## 📝 Usage

1. **Register/Login**: Create an admin account or login with existing credentials
2. **Dashboard**: Access the main dashboard with three main sections
3. **Students**: Add, view, edit, or delete student records
4. **Teachers**: Manage teacher information
5. **Attendance**: Mark attendance and view records by student and date

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support or questions, please contact the development team or create an issue in the repository.

---

**Note**: This application is designed for educational institutions to manage student and teacher data efficiently. Ensure proper data backup and security measures when deploying to production.</content>
<filePath="c:\Users\umara\OneDrive\Desktop\My_Projects\student_management_system\README.md#   s t u d e n t _ m a n a g e m e n t _ s y s t e m _  
 