package service;

import dto.LoginDTO;
import dto.UserDTO;
import org.springframework.http.ResponseEntity;

public interface AuthService {
    ResponseEntity<?> login(LoginDTO loginDTO);
    UserDTO register(UserDTO dto);
}
