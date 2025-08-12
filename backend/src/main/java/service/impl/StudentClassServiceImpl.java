package service.impl;

import dto.StudentClassDTO;
import entity.StudentClass;
import entity.Student;
import entity.ClassEntity;
import repository.StudentClassRepository;
import repository.StudentRepository;
import repository.ClassRepository;
import service.StudentClassService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class StudentClassServiceImpl implements StudentClassService {

    private final StudentClassRepository repository;
    private final StudentRepository studentRepository;
    private final ClassRepository classRepository;

    @Override
    public List<StudentClassDTO> getAllStudentClasses() {
        return repository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<StudentClassDTO> getByClassId(Long classId) {
        return repository.findByClassId(classId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<StudentClassDTO> getByStudentId(Long studentId) {
        return repository.findByStudentId(studentId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public StudentClassDTO assignStudentToClass(StudentClassDTO dto) {
        Student student = studentRepository.findById(dto.getStudentId()).orElseThrow();
        ClassEntity classEntity = classRepository.findById(dto.getClassId()).orElseThrow();
        StudentClass entity = StudentClass.builder()
                .student(student)
                .classEntity(classEntity)
                .build();
        return toDTO(repository.save(entity));
    }

    @Override
    public void removeStudentFromClass(Long id) {
        repository.deleteById(id);
    }

    private StudentClassDTO toDTO(StudentClass entity) {
        return StudentClassDTO.builder()
                .id(entity.getId())
                .studentId(entity.getStudentId())
                .classId(entity.getClassId())
                .build();
    }
}