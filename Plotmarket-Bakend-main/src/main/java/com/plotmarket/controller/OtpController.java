package com.plotmarket.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.plotmarket.service.impl.OtpService;

@RestController
@RequestMapping("/api/otp")
@CrossOrigin(origins = "http://localhost:3000")
public class OtpController {

	@Autowired
	private OtpService otpService;

	@PostMapping("/send")
	public ResponseEntity<Map<String, Object>> sendOtp(@RequestBody Map<String, String> request) {
		try {
			String email = request.get("email");
			if (email == null || email.isEmpty()) {
				return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("message", "Email must be provided"));
			}

			// Call the service and get expiry time
			LocalDateTime expiryTime = otpService.generateAndSendSignUpOtp(email);

			Map<String, Object> response = new HashMap<>();
			response.put("message", "OTP sent successfully");
			response.put("expiryTime", expiryTime);

			return ResponseEntity.ok(response);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(Map.of("message", "Failed to send OTP", "error", e.getMessage()));
		}
	}

	@PostMapping("/verify")
	public ResponseEntity<String> verifyOtp(@RequestBody Map<String, String> request) {
		try {
			String email = request.get("email");
			String otp = request.get("otp");
			if (email == null || email.isEmpty() || otp == null || otp.isEmpty()) {
				return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email and OTP must be provided");
			}
			boolean isVerified = otpService.verifySignUpOtp(email, otp);
			if (isVerified) {
				return ResponseEntity.ok("OTP verified successfully");
			} else {
				return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid or expired OTP");
			}
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Failed to verify OTP: " + e.getMessage());
		}
	}
}
