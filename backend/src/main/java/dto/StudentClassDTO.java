package dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentClassDTO {
    private Long id;
    private Long studentId;
    private Long classId;
}
