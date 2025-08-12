package dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClassDTO {
    private Long id;
    private String classCode;
    private String name;
    private String semester;
    private Long subjectId;
    private Long teacherId;
}