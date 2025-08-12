package service.impl;

import dto.GradeDTO;
import entity.Grade;
import entity.Student;
import entity.Subject;
import entity.Teacher;
import repository.GradeRepository;
import repository.StudentRepository;
import repository.SubjectRepository;
import repository.TeacherRepository;
import service.GradeService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class GradeServiceImpl implements GradeService {
    private final GradeRepository gradeRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final TeacherRepository teacherRepository;

    @Override
    public List<GradeDTO> getGradesByStudentId(Long studentId) {
        Student student = studentRepository.findById(studentId).orElseThrow();
        return gradeRepository.findByStudent(student).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public GradeDTO addGrade(GradeDTO dto) {
        Grade g = toEntity(dto);
        return toDTO(gradeRepository.save(g));
    }

    @Override
    public GradeDTO updateGrade(Long id, GradeDTO dto) {
        Optional<Grade> opt = gradeRepository.findById(id);
        if (opt.isPresent()) {
            Grade g = opt.get();
            g.setScore(dto.getScore() != null ? dto.getScore().floatValue() : null);
            g.setSemester(dto.getSemester());
            return toDTO(gradeRepository.save(g));
        }
        return null;
    }

    @Override
    public void deleteGrade(Long id) {
        gradeRepository.deleteById(id);
    }

    private GradeDTO toDTO(Grade g) {
    GradeDTO dto = new GradeDTO();
    dto.setId(g.getId());
    dto.setStudentId(g.getStudent().getId());
    dto.setSubjectId(g.getSubject().getId());
    dto.setSemester(g.getSemester());
    dto.setScore(g.getScore() != null ? g.getScore().doubleValue() : null);
    dto.setTeacherId(g.getTeacher().getId());
    return dto;
    }

    private Grade toEntity(GradeDTO dto) {
    Student student = studentRepository.findById(dto.getStudentId()).orElseThrow();
    Subject subject = subjectRepository.findById(dto.getSubjectId()).orElseThrow();
    Teacher teacher = teacherRepository.findById(dto.getTeacherId()).orElseThrow();
    Grade g = new Grade();
    g.setStudent(student);
    g.setSubject(subject);
    g.setSemester(dto.getSemester());
    g.setScore(dto.getScore() != null ? dto.getScore().floatValue() : null);
    g.setTeacher(teacher);
    return g;
    }
}