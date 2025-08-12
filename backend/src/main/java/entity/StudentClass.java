package entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "student_class")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentClass {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;

    @ManyToOne
    @JoinColumn(name = "class_id")
    private ClassEntity classEntity;

    public Long getStudentId() {
        return student != null ? student.getId() : null;
    }

    public Long getClassId() {
        return classEntity != null ? classEntity.getId() : null;
    }
}
