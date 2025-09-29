package com.plotmarket.service.impl;

import com.plotmarket.dto.UserDTO;
import com.plotmarket.exception.ResourceNotFoundException;
import com.plotmarket.model.Role;
import com.plotmarket.model.User;
import com.plotmarket.repository.UserRepository;
import com.plotmarket.security.JwtService;
import com.plotmarket.service.UserService;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    private BCryptPasswordEncoder bCryptPasswordEncoder = new BCryptPasswordEncoder(12);

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtService jwtService;

    @Override
    public UserDTO createUser(UserDTO userDTO) {
        User user = modelMapper.map(userDTO, User.class);

        String generatedId = generateUserId();
        user.setId(generatedId);

        user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
        user.setRole(Role.USER);

        User savedUser = userRepository.save(user);

        return modelMapper.map(savedUser, UserDTO.class);
    }

    @Override
    public UserDTO updateUser(String id, UserDTO userDTO) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "Id", id));

        user.setName(userDTO.getName());
        user.setEmail(userDTO.getEmail());
        user.setPhone(userDTO.getPhone());

        user = userRepository.save(user);

        return modelMapper.map(user, UserDTO.class);
    }

    @Override
    public void deleteUser(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "Id", id));
        userRepository.delete(user);
    }

    @Override
    public UserDTO getUserById(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "Id", id));

        return modelMapper.map(user, UserDTO.class);
    }

    @Override
    public UserDTO getUserByEmail(String email) {
        User user = userRepository.findByEmail(email);
        if (user == null) {
            throw new ResourceNotFoundException("User", "Email", email);
        }
        return modelMapper.map(user, UserDTO.class);
    }

    @Override
    public List<User> getAllUsers() {
    	
    	List<User> list = userRepository.findAll();
    	return list;
    }

    public String Login(User user) {
        String email = user.getEmail();
        String password = user.getPassword();
        
        
        Authentication authenticate = authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(email, password));

        if (authenticate.isAuthenticated()) {
            System.out.println("Authentication successful: true");
            return jwtService.generateToken(email);
        }

        System.out.println("Authentication successful: false");
        return "fail";
    }

    @Override
    public String getUserIdByEmail(String email) {
        User user = userRepository.getUserIdByEmail(email);
        if (user == null) {
            throw new ResourceNotFoundException("User", "Email", email);
        }
        return user.getId();
    }

    private String generateUserId() {
        String prefix = "U";
        int randomNumber = 100000 + new Random().nextInt(900000); // 6-digit number
        return prefix + randomNumber;
    }
    
    public String getUserRoleByEmail(String email) {
        try {
        	User user = userRepository.findByEmail(email);
        	return user.getRole().toString();
		} catch (Exception e) {
			throw new RuntimeException("User not Found");
		}
    }

}
