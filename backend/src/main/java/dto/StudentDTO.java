package dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentDTO {
    private Long id;
    private String studentCode;
    private String fullName;
    private String dob;
    private String gender;
    private Long userId;
}
