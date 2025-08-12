-- Tạo bảng users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL -- 'admin', 'teacher', 'student'
);

-- Tạo bảng students
CREATE TABLE student (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    student_code VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    dob DATE,
    gender VARCHAR(10)
);

-- Tạo bảng teachers
CREATE TABLE teacher (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    teacher_code VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);

-- Tạo bảng class
CREATE TABLE class_entity (
    id SERIAL PRIMARY KEY,
    class_code VARCHAR(50) UNIQUE NOT NULL,
    class_name VARCHAR(100) NOT NULL
);

-- Tạo bảng subject
CREATE TABLE subject (
    id SERIAL PRIMARY KEY,
    subject_code VARCHAR(50) UNIQUE NOT NULL,
    subject_name VARCHAR(100) NOT NULL
);

-- Tạo bảng student_class (liên kết nhiều-nhiều)
CREATE TABLE student_class (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES student(id) ON DELETE CASCADE,
    class_id INTEGER NOT NULL REFERENCES class_entity(id) ON DELETE CASCADE
);

-- Tạo bảng grade
CREATE TABLE grade (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES student(id) ON DELETE CASCADE,
    subject_id INTEGER NOT NULL REFERENCES subject(id) ON DELETE CASCADE,
    teacher_id INTEGER NOT NULL REFERENCES teacher(id) ON DELETE CASCADE,
    semester VARCHAR(20),
    score FLOAT
);

-- Dữ liệu mẫu users
INSERT INTO users (username, password, role) VALUES
    ('admin', '$2a$10$adminhash', 'admin'),
    ('teacher1', '$2a$10$teacher1hash', 'teacher'),
    ('student1', '$2a$10$student1hash', 'student');

-- Dữ liệu mẫu teachers
INSERT INTO teacher (user_id, teacher_code, full_name, email) VALUES
    (2, 'T1', 'Nguyen Van A', 'teacher1@example.com');

-- Dữ liệu mẫu students
INSERT INTO student (user_id, student_code, full_name, dob, gender) VALUES
    (3, 'S1', 'Le Thi B', '2003-05-10', 'Nữ');

-- Dữ liệu mẫu class
INSERT INTO class_entity (class_code, class_name) VALUES
    ('C1', 'CNTT K21A');

-- Dữ liệu mẫu subject
INSERT INTO subject (subject_code, subject_name) VALUES
    ('SUB1', 'Toán cao cấp');

-- Dữ liệu mẫu student_class
INSERT INTO student_class (student_id, class_id) VALUES
    (1, 1);

-- Dữ liệu mẫu grade
INSERT INTO grade (student_id, subject_id, teacher_id, semester, score) VALUES
    (1, 1, 1, '2024-2025-1', 8.5);
