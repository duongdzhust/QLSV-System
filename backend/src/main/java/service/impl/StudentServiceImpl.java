package service.impl;

import dto.StudentDTO;
import entity.Student;
import repository.StudentRepository;
import service.StudentService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class StudentServiceImpl implements StudentService {
    private final StudentRepository studentRepository;

    @Override
    public List<StudentDTO> getAllStudents() {
        return studentRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public StudentDTO getStudentById(Long id) {
        return studentRepository.findById(id)
                .map(this::toDTO)
                .orElse(null);
    }

    @Override
    public StudentDTO createStudent(StudentDTO dto) {
        Student s = toEntity(dto);
        return toDTO(studentRepository.save(s));
    }

    @Override
    public StudentDTO updateStudent(Long id, StudentDTO dto) {
        Optional<Student> opt = studentRepository.findById(id);
        if (opt.isPresent()) {
            Student s = opt.get();
            s.setStudentCode(dto.getStudentCode());
            s.setFullName(dto.getFullName());
            s.setDob(dto.getDob());
            s.setGender(dto.getGender());
            return toDTO(studentRepository.save(s));
        }
        return null;
    }

    @Override
    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }

    private StudentDTO toDTO(Student s) {
        return StudentDTO.builder()
                .id(s.getId())
                .studentCode(s.getStudentCode())
                .fullName(s.getFullName())
                .dob(s.getDob())
                .gender(s.getGender())
                .userId(s.getUser() != null ? s.getUser().getId() : null)
                .build();
    }

    private Student toEntity(StudentDTO dto) {
        return Student.builder()
                .studentCode(dto.getStudentCode())
                .fullName(dto.getFullName())
                .dob(dto.getDob())
                .gender(dto.getGender())
                .build();
    }
}