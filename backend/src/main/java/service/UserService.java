package service;

import dto.UserDTO;

public interface UserService {
    UserDTO findByUsername(String username);
    UserDTO createUser(UserDTO userDTO);
}