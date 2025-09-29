package com.plotmarket.service;

import com.plotmarket.dto.UserDTO;
import com.plotmarket.model.User;

import java.util.List;
import java.util.UUID;

public interface UserService {
    UserDTO createUser(UserDTO userDTO);
    
    UserDTO updateUser(String id, UserDTO userDTO);
    
    void deleteUser(String id);
    
    UserDTO getUserById(String id);
    
    UserDTO getUserByEmail(String email);
    
    List<User> getAllUsers();
    
    String getUserIdByEmail(String email);
    
    String getUserRoleByEmail(String email);
    
    String Login(User user);
}
