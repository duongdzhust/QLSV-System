package dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GradeDTO {
    private Long id;
    private Long studentId;
    private Long subjectId;
    private String semester;
    private Double score;
    private Long teacherId;
}