package service.impl;

import dto.UserDTO;
import entity.User;
import repository.UserRepository;
import service.UserService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;

    @Override
    public UserDTO findByUsername(String username) {
        Optional<User> opt = userRepository.findByUsername(username);
        return opt.map(this::toDTO).orElse(null);
    }

    @Override
    public UserDTO createUser(UserDTO dto) {
    User u = new User();
    u.setUsername(dto.getUsername());
    u.setPassword(dto.getPassword());
    u.setRole(dto.getRole());
    return toDTO(userRepository.save(u));
    }

    private UserDTO toDTO(User u) {
        return UserDTO.builder()
                .id(u.getId())
                .username(u.getUsername())
                .role(u.getRole())
                .build();
    }
}
