const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken');

// Page Navigation
function showLogin() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('registerPage').classList.remove('active');
}

function showRegister() {
    document.getElementById('registerPage').classList.add('active');
    document.getElementById('loginPage').classList.remove('active');
}

function showDashboard() {
    document.getElementById('dashboard').classList.add('active');
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('registerPage').classList.remove('active');
    loadStudents();
    loadStudentsForAttendance();
}

// Section Navigation
function showStudents() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('studentsSection').classList.add('active');
    document.getElementById('studentsBtn').classList.add('active');
    loadStudents();
}

function showTeachers() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('teachersSection').classList.add('active');
    document.getElementById('teachersBtn').classList.add('active');
    loadTeachers();
}

function showAttendance() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('attendanceSection').classList.add('active');
    document.getElementById('attendanceBtn').classList.add('active');
    loadStudentsForAttendance();
    document.getElementById('attendanceDate').value = new Date().toISOString().split('T')[0];
}

// Authentication
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('email', document.getElementById('loginEmail').value);
    formData.append('password', document.getElementById('loginPassword').value);

    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            body: formData,
            mode: 'cors'
        });

        const data = await response.json();
        
        if (response.status === 200 && data.token) {
            authToken = data.token;
            localStorage.setItem('authToken', authToken);
            showAlert('Login successful!', 'success', 'loginMessage');
            setTimeout(() => showDashboard(), 1000);
        } else if (response.status === 401) {
            showAlert(data.message || 'Invalid password', 'error', 'loginMessage');
        } else if (response.status === 400) {
            showAlert(formatValidationErrors(data), 'error', 'loginMessage');
        } else {
            showAlert(data.message || 'Login failed', 'error', 'loginMessage');
        }
    } catch (error) {
        showAlert('Network error. Please try again.', 'error');
    }
});

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        name: document.getElementById('registerName').value,
        email: document.getElementById('registerEmail').value,
        password: document.getElementById('registerPassword').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (response.status === 201) {
            showAlert(result.message || 'Admin registered successfully', 'success', 'registerMessage');
            setTimeout(() => {
                showLogin();
                document.getElementById('registerForm').reset();
            }, 2000);
        } else if (response.status === 400) {
            showAlert(result.message || formatValidationErrors(result), 'error', 'registerMessage');
        } else {
            showAlert(result.message || 'Registration failed', 'error', 'registerMessage');
        }
    } catch (error) {
        showAlert('Network error. Please try again.', 'error');
    }
});

function logout() {
    localStorage.removeItem('authToken');
    authToken = null;
    document.getElementById('dashboard').classList.remove('active');
    showLogin();
}

// Students Management
async function loadStudents() {
    try {
        const response = await fetch(`${API_BASE_URL}/students`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        if (response.status === 200) {
            const result = await response.json();
            displayStudents(result.data || []);
        } else {
            const result = await response.json();
            showAlert(result.message || 'Failed to load students', 'error');
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
}

function displayStudents(students) {
    const tbody = document.querySelector('#studentsTable tbody');
    tbody.innerHTML = '';

    students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.age}</td>
            <td>${student.department}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editStudent(${student.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function showAddStudentModal() {
    document.getElementById('addStudentModal').style.display = 'block';
}

document.getElementById('addStudentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        name: document.getElementById('studentName').value,
        email: document.getElementById('studentEmail').value,
        age: parseInt(document.getElementById('studentAge').value),
        department: document.getElementById('studentDepartment').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/students`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (response.status === 200) {
            showAlert(result.message || 'Student added successfully', 'success');
            closeModal('addStudentModal');
            document.getElementById('addStudentForm').reset();
            loadStudents();
            loadStudentsForAttendance();
        } else if (response.status === 400) {
            showAlert(result.message || formatValidationErrors(result), 'error');
        } else {
            showAlert(result.message || 'Failed to add student', 'error');
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
});

async function editStudent(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/students`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        if (response.ok) {
            const result = await response.json();
            const student = result.data.find(s => s.id === id);
            
            if (student) {
                document.getElementById('editStudentId').value = student.id;
                document.getElementById('editStudentName').value = student.name;
                document.getElementById('editStudentEmail').value = student.email;
                document.getElementById('editStudentAge').value = student.age;
                document.getElementById('editStudentDepartment').value = student.department;
                document.getElementById('editStudentModal').style.display = 'block';
            }
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
}

document.getElementById('editStudentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('editStudentId').value;
    const data = {
        name: document.getElementById('editStudentName').value,
        email: document.getElementById('editStudentEmail').value,
        age: parseInt(document.getElementById('editStudentAge').value),
        department: document.getElementById('editStudentDepartment').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/students/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (response.status === 200) {
            showAlert(result.message || 'Student updated successfully', 'success');
            closeModal('editStudentModal');
            loadStudents();
        } else if (response.status === 404) {
            showAlert(result.message || 'Student not found', 'error');
        } else if (response.status === 400) {
            showAlert(formatValidationErrors(result), 'error');
        } else {
            showAlert(result.message || 'Failed to update student', 'error');
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
});

async function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/students/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${authToken}`
                }
            });

            const result = await response.json();
            
            if (response.status === 200) {
                showAlert(result.message || 'Student deleted successfully', 'success');
                loadStudents();
                loadStudentsForAttendance();
            } else if (response.status === 404) {
                showAlert(result.message || 'Student not found', 'error');
            } else {
                showAlert(result.message || 'Failed to delete student', 'error');
            }
        } catch (error) {
            showAlert('Network error', 'error');
        }
    }
}

// Teachers Management
async function loadTeachers() {
    try {
        const response = await fetch(`${API_BASE_URL}/teachers`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        if (response.status === 200) {
            const result = await response.json();
            displayTeachers(result.data || []);
        } else {
            const result = await response.json();
            showAlert(result.message || 'Failed to load teachers', 'error');
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
}

function displayTeachers(teachers) {
    const tbody = document.querySelector('#teachersTable tbody');
    tbody.innerHTML = '';

    teachers.forEach(teacher => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${teacher.id}</td>
            <td>${teacher.name}</td>
            <td>${teacher.email}</td>
            <td>${teacher.age}</td>
            <td>${teacher.subject}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editTeacher(${teacher.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteTeacher(${teacher.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function showAddTeacherModal() {
    document.getElementById('addTeacherModal').style.display = 'block';
}

document.getElementById('addTeacherForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        name: document.getElementById('teacherName').value,
        email: document.getElementById('teacherEmail').value,
        age: parseInt(document.getElementById('teacherAge').value),
        subject: document.getElementById('teacherSubject').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/teachers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (response.status === 201) {
            showAlert(result.message || 'Teacher added successfully', 'success');
            closeModal('addTeacherModal');
            document.getElementById('addTeacherForm').reset();
            loadTeachers();
        } else if (response.status === 400) {
            showAlert(formatValidationErrors(result), 'error');
        } else {
            showAlert(result.message || 'Failed to add teacher', 'error');
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
});

async function editTeacher(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/teachers`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        if (response.ok) {
            const result = await response.json();
            const teacher = result.data.find(t => t.id === id);
            
            if (teacher) {
                document.getElementById('editTeacherId').value = teacher.id;
                document.getElementById('editTeacherName').value = teacher.name;
                document.getElementById('editTeacherEmail').value = teacher.email;
                document.getElementById('editTeacherAge').value = teacher.age;
                document.getElementById('editTeacherSubject').value = teacher.subject;
                document.getElementById('editTeacherModal').style.display = 'block';
            }
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
}

document.getElementById('editTeacherForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('editTeacherId').value;
    const data = {
        name: document.getElementById('editTeacherName').value,
        email: document.getElementById('editTeacherEmail').value,
        age: parseInt(document.getElementById('editTeacherAge').value),
        subject: document.getElementById('editTeacherSubject').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/teachers/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (response.status === 200) {
            showAlert(result.message || 'Teacher updated successfully', 'success');
            closeModal('editTeacherModal');
            loadTeachers();
        } else if (response.status === 404) {
            showAlert(result.message || 'Teacher not found', 'error');
        } else if (response.status === 400) {
            showAlert(formatValidationErrors(result), 'error');
        } else {
            showAlert(result.message || 'Failed to update teacher', 'error');
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
});

async function deleteTeacher(id) {
    if (confirm('Are you sure you want to delete this teacher?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/teachers/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${authToken}`
                }
            });

            const result = await response.json();
            
            if (response.status === 200) {
                showAlert(result.message || 'Teacher deleted successfully', 'success');
                loadTeachers();
            } else if (response.status === 404) {
                showAlert(result.message || 'Teacher not found', 'error');
            } else {
                showAlert(result.message || 'Failed to delete teacher', 'error');
            }
        } catch (error) {
            showAlert('Network error', 'error');
        }
    }
}

// Attendance Management
async function loadStudentsForAttendance() {
    try {
        const response = await fetch(`${API_BASE_URL}/students`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        if (response.ok) {
            const result = await response.json();
            const select = document.getElementById('studentSelect');
            select.innerHTML = '<option value="">Select Student</option>';
            
            result.data.forEach(student => {
                const option = document.createElement('option');
                option.value = student.id;
                option.textContent = `${student.name} (${student.email})`;
                select.appendChild(option);
            });
        }
    } catch (error) {
        showAlert('Failed to load students for attendance', 'error');
    }
}

document.getElementById('attendanceForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        student_id: parseInt(document.getElementById('studentSelect').value),
        date: document.getElementById('attendanceDate').value,
        status: document.getElementById('attendanceStatus').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/attendance`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (response.status === 201) {
            showAlert(result.message || 'Attendance marked successfully', 'success');
            document.getElementById('attendanceForm').reset();
            document.getElementById('attendanceDate').value = new Date().toISOString().split('T')[0];
        } else if (response.status === 400) {
            showAlert(result.message || formatValidationErrors(result), 'error');
        } else if (response.status === 404) {
            showAlert(result.message || 'Student not found', 'error');
        } else {
            showAlert(result.message || 'Failed to mark attendance', 'error');
        }
    } catch (error) {
        showAlert('Network error', 'error');
    }
});

// Modal Management
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Alert System
function showAlert(message, type, containerId = null) {
    if (containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.className = `form-message ${type}`;
            container.textContent = message;
            setTimeout(() => {
                container.className = 'form-message';
                container.textContent = '';
            }, 5000);
            return;
        }
    }
    
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    document.body.insertBefore(alert, document.body.firstChild);
    
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (authToken) {
        showDashboard();
    } else {
        showLogin();
    }
});

// Format validation errors from Marshmallow
function formatValidationErrors(errors) {
    if (typeof errors === 'object' && !errors.message) {
        const messages = [];
        for (const [field, msgs] of Object.entries(errors)) {
            if (Array.isArray(msgs)) {
                messages.push(`${field}: ${msgs.join(', ')}`);
            }
        }
        return messages.join(' | ') || 'Validation error';
    }
    return errors.message || 'Validation error';
}

// Close modals when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}