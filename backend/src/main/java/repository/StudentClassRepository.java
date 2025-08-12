package repository;

import entity.StudentClass;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface StudentClassRepository extends JpaRepository<StudentClass, Long> {
    @Query("SELECT sc FROM StudentClass sc WHERE sc.classEntity.id = :classId")
    List<StudentClass> findByClassId(@Param("classId") Long classId);

    @Query("SELECT sc FROM StudentClass sc WHERE sc.student.id = :studentId")
    List<StudentClass> findByStudentId(@Param("studentId") Long studentId);
}