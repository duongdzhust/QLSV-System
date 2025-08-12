package service.impl;

import dto.SubjectDTO;
import entity.Subject;
import repository.SubjectRepository;
import service.SubjectService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class SubjectServiceImpl implements SubjectService {
    private final SubjectRepository subjectRepository;

    @Override
    public List<SubjectDTO> getAllSubjects() {
        return subjectRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public SubjectDTO getSubjectById(Long id) {
        return subjectRepository.findById(id)
                .map(this::toDTO)
                .orElse(null);
    }

    @Override
    public SubjectDTO createSubject(SubjectDTO dto) {
        Subject s = toEntity(dto);
        return toDTO(subjectRepository.save(s));
    }

    @Override
    public SubjectDTO updateSubject(Long id, SubjectDTO dto) {
        Optional<Subject> opt = subjectRepository.findById(id);
        if (opt.isPresent()) {
            Subject s = opt.get();
            s.setSubjectCode(dto.getSubjectCode());
            s.setName(dto.getName());
            s.setCredits(dto.getCredits());
            return toDTO(subjectRepository.save(s));
        }
        return null;
    }

    @Override
    public void deleteSubject(Long id) {
        subjectRepository.deleteById(id);
    }

    private SubjectDTO toDTO(Subject s) {
        return SubjectDTO.builder()
                .id(s.getId())
                .subjectCode(s.getSubjectCode())
                .name(s.getName())
                .credits(s.getCredits())
                .build();
    }

    private Subject toEntity(SubjectDTO dto) {
        return Subject.builder()
                .subjectCode(dto.getSubjectCode())
                .name(dto.getName())
                .credits(dto.getCredits())
                .build();
    }
}

