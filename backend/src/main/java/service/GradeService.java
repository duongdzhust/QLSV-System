package service;

import dto.GradeDTO;
import java.util.List;

public interface GradeService {
    List<GradeDTO> getGradesByStudentId(Long studentId);
    GradeDTO addGrade(GradeDTO gradeDTO);
    GradeDTO updateGrade(Long id, GradeDTO gradeDTO);
    void deleteGrade(Long id);
}
