package service;

import dto.StudentClassDTO;
import java.util.List;

public interface StudentClassService {
    List<StudentClassDTO> getAllStudentClasses();
    List<StudentClassDTO> getByClassId(Long classId);
    List<StudentClassDTO> getByStudentId(Long studentId);
    StudentClassDTO assignStudentToClass(StudentClassDTO dto);
    void removeStudentFromClass(Long id);
}
