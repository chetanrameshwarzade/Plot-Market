package com.plotmarket.model;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class Otp {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String otp;

	private String email;

	private LocalDateTime expiryTime;
	
	 public Otp(String email, String otp, LocalDateTime expiryTime) {
	        this.email = email;
	        this.otp = otp;
	        this.expiryTime = expiryTime;
	    }

}
