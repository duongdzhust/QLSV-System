package controller;

import dto.StudentClassDTO;
import service.StudentClassService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student-classes")
@RequiredArgsConstructor
public class StudentClassController {

    private final StudentClassService service;

    @GetMapping("/class/{classId}")
    public ResponseEntity<List<StudentClassDTO>> getByClass(@PathVariable Long classId) {
        return ResponseEntity.ok(service.getByClassId(classId));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<StudentClassDTO>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(service.getByStudentId(studentId));
    }

    @PostMapping
    public ResponseEntity<StudentClassDTO> assign(@RequestBody StudentClassDTO dto) {
        return ResponseEntity.ok(service.assignStudentToClass(dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id) {
        service.removeStudentFromClass(id);
        return ResponseEntity.noContent().build();
    }
}
