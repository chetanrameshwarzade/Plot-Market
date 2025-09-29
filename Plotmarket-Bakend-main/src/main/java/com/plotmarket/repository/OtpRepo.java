package com.plotmarket.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.plotmarket.model.Otp;

public interface OtpRepo extends JpaRepository<Otp, Integer> {

	Optional<Otp> findByEmailAndOtp(String email, String otp);
	
    Optional<Otp> findByEmail(String email);
}
