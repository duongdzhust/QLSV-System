package service.impl;

import dto.TeacherDTO;
import entity.Teacher;
import repository.TeacherRepository;
import service.TeacherService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class TeacherServiceImpl implements TeacherService {
    private final TeacherRepository teacherRepository;

    @Override
    public List<TeacherDTO> getAllTeachers() {
        return teacherRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public TeacherDTO getTeacherById(Long id) {
        return teacherRepository.findById(id)
                .map(this::toDTO)
                .orElse(null);
    }

    @Override
    public TeacherDTO createTeacher(TeacherDTO dto) {
        Teacher t = toEntity(dto);
        return toDTO(teacherRepository.save(t));
    }

    @Override
    public TeacherDTO updateTeacher(Long id, TeacherDTO dto) {
        Optional<Teacher> opt = teacherRepository.findById(id);
        if (opt.isPresent()) {
            Teacher t = opt.get();
            t.setTeacherCode(dto.getTeacherCode());
            t.setFullName(dto.getFullName());
            t.setEmail(dto.getEmail());
            return toDTO(teacherRepository.save(t));
        }
        return null;
    }

    @Override
    public void deleteTeacher(Long id) {
        teacherRepository.deleteById(id);
    }

    private TeacherDTO toDTO(Teacher t) {
        return TeacherDTO.builder()
                .id(t.getId())
                .teacherCode(t.getTeacherCode())
                .fullName(t.getFullName())
                .email(t.getEmail())
                .userId(t.getUser() != null ? t.getUser().getId() : null)
                .build();
    }

    private Teacher toEntity(TeacherDTO dto) {
        return Teacher.builder()
                .teacherCode(dto.getTeacherCode())
                .fullName(dto.getFullName())
                .email(dto.getEmail())
                .build();
    }
}
