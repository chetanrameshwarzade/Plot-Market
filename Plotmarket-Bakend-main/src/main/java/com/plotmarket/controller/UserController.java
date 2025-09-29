package com.plotmarket.controller;

import com.plotmarket.dto.UserDTO;
import com.plotmarket.exception.ApiResponse;
import com.plotmarket.model.User;
import com.plotmarket.service.UserService;
import com.plotmarket.service.impl.OtpService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

	@Autowired
	private UserService userService;

	@Autowired
	private OtpService otpService;

	@PostMapping("/register")
	public ResponseEntity<ApiResponse> createUserAfterOtp(@RequestBody UserDTO userDTO) {
		boolean otpVerified = otpService.wasOtpVerified(userDTO.getEmail());

		if (!otpVerified) {
			return new ResponseEntity<>(new ApiResponse("OTP not verified. Cannot register.", false),
					HttpStatus.BAD_REQUEST);
		}

		try {
			userService.createUser(userDTO);
			return new ResponseEntity<>(new ApiResponse("User created successfully", true), HttpStatus.CREATED);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to create user: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/{id}")
	public ResponseEntity<ApiResponse> updateUser(@PathVariable String id, @RequestBody UserDTO userDTO) {
		try {
			userService.updateUser(id, userDTO);
			return new ResponseEntity<>(new ApiResponse("User updated successfully", true), HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to update user: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<ApiResponse> deleteUser(@PathVariable String id) {
		try {
			userService.deleteUser(id);
			return new ResponseEntity<>(new ApiResponse("User deleted successfully", true), HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("User not found or could not be deleted", false),
					HttpStatus.NOT_FOUND);
		}
	}

	@GetMapping("/{id}")
	public ResponseEntity<?> getUserById(@PathVariable String id) {
		try {
			UserDTO userDTO = userService.getUserById(id);
			if (userDTO != null) {
				return new ResponseEntity<>(userDTO, HttpStatus.OK);
			} else {
				return new ResponseEntity<>(new ApiResponse("User not found", false), HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to fetch user: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping
	public ResponseEntity<?> getAllUsers() {
		try {
			List<User> users = userService.getAllUsers();
			return new ResponseEntity<>(users, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to fetch users: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PostMapping("/login")
	public ResponseEntity<?> userLogin(@RequestBody User user) {
		try {
			String token = userService.Login(user);
			if (token == null) {
				Map<String, String> error = new HashMap<>();
				error.put("error", "Login failed. Either user not verified or credentials are incorrect.");
				return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
			}

			String id = userService.getUserIdByEmail(user.getEmail());
			
			String role = userService.getUserRoleByEmail(user.getEmail());
			
			Map<String, String> response = new HashMap<>();
			response.put("token", token);
			response.put("userId", id);
			response.put("role", role);
			return ResponseEntity.ok(response);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Login failed: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
}
