package service.impl;


import dto.ClassDTO;
import entity.ClassEntity;
import entity.Teacher;
import entity.Subject;
import repository.ClassRepository;
import service.ClassService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class ClassServiceImpl implements ClassService {
    private final ClassRepository classRepository;

    @Override
    public List<ClassDTO> getAllClasses() {
        return classRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ClassDTO getClassById(Long id) {
        return classRepository.findById(id)
                .map(this::toDTO)
                .orElse(null);
    }

    @Override
    public ClassDTO createClass(ClassDTO dto) {
        ClassEntity c = toEntity(dto);
        return toDTO(classRepository.save(c));
    }

    @Override
    public ClassDTO updateClass(Long id, ClassDTO dto) {
        Optional<ClassEntity> opt = classRepository.findById(id);
        if (opt.isPresent()) {
            ClassEntity c = opt.get();
            c.setClassCode(dto.getClassCode());
            c.setName(dto.getName());
            c.setSemester(dto.getSemester());
            c.setTeacher(c.getTeacher());
            c.setSubject(c.getSubject());
            return toDTO(classRepository.save(c));
        }
        return null;
    }

    @Override
    public void deleteClass(Long id) {
        classRepository.deleteById(id);
    }

    private ClassDTO toDTO(ClassEntity c) {
        return ClassDTO.builder()
                .id(c.getId())
                .classCode(c.getClassCode())
                .name(c.getName())
                .semester(c.getSemester())
                .teacherId(c.getTeacher().getId())
                .subjectId(c.getSubject().getId())
                .build();
    }

    private ClassEntity toEntity(ClassDTO dto) {
        ClassEntity c = ClassEntity.builder()
                .classCode(dto.getClassCode())
                .name(dto.getName())
                .semester(dto.getSemester())
                .build();
        // Set relations
        if (dto.getTeacherId() != null) {
            c.setTeacher(new Teacher(dto.getTeacherId()));
        }
        if (dto.getSubjectId() != null) {
            c.setSubject(new Subject(dto.getSubjectId()));
        }
        return c;
    }
}