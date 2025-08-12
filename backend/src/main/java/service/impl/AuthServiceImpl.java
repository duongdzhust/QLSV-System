package service.impl;

import dto.LoginDTO;
import dto.UserDTO;
import entity.User;
import repository.UserRepository;
import service.AuthService;
import util.JwtUtil;
import entity.Teacher;
import entity.Student;
import repository.TeacherRepository;
import repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;

    @Override
    public ResponseEntity<?> login(LoginDTO loginDTO) {
        User user = userRepository.findByUsername(loginDTO.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(loginDTO.getPassword(), user.getPassword())) {
            return ResponseEntity.badRequest().body("Invalid credentials");
        }

        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
        // Có thể trả về thêm userId, role nếu cần
        return ResponseEntity.ok().body("Bearer " + token);
    }

    @Override
    public UserDTO register(UserDTO dto) {
        // 1. Tạo User
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setRole(dto.getRole());
        userRepository.save(user);

        // 2. Nếu role = teacher, tạo Teacher liên kết user
        if ("teacher".equals(dto.getRole())) {
            Teacher t = Teacher.builder()
                    .user(user)
                    .teacherCode("T" + user.getId())
                    .fullName(dto.getUsername())
                    .email(dto.getUsername() + "@example.com")
                    .build();
            teacherRepository.save(t);
        }
        // 3. Nếu role = student, tạo Student liên kết user
        if ("student".equals(dto.getRole())) {
            Student s = Student.builder()
                    .user(user)
                    .studentCode("S" + user.getId())
                    .fullName(dto.getUsername())
                    .build();
            studentRepository.save(s);
        }
        // Admin chỉ cần tạo user
        dto.setId(user.getId());
        return dto;
    }

}
