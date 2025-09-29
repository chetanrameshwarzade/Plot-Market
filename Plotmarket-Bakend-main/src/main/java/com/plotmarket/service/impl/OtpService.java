package com.plotmarket.service.impl;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Optional;
import java.util.Random;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.plotmarket.model.Otp;
import com.plotmarket.repository.OtpRepo;

@Service
public class OtpService {

    @Autowired
    private EmailService emailService;

    @Autowired
    private OtpRepo otpRepo;

    private Set<String> verifiedEmails = new HashSet<>();

    public LocalDateTime generateAndSendSignUpOtp(String email) {
        String otp = generateOtp();
        LocalDateTime expiryTime = LocalDateTime.now().plusMinutes(5);
        Optional<Otp> existingOtp = otpRepo.findByEmail(email);

        if (existingOtp.isPresent()) {
            Otp otpEntity = existingOtp.get();
            otpEntity.setOtp(otp);
            otpEntity.setExpiryTime(expiryTime);
            otpRepo.save(otpEntity);
        } else {
            Otp otpEntity = new Otp(email, otp, expiryTime);
            otpRepo.save(otpEntity);
        }

        emailService.sendMail(email, "Signup OTP", "Your OTP is : " + otp);

        return expiryTime;
    }

    public boolean verifySignUpOtp(String email, String otp) {
        Optional<Otp> otpEntityOpt = otpRepo.findByEmailAndOtp(email, otp);

        if (otpEntityOpt.isPresent()) {
            Otp otpEntity = otpEntityOpt.get();
            if (otpEntity.getExpiryTime().isBefore(LocalDateTime.now())) {
                throw new RuntimeException("OTP expired.");
            }
            otpRepo.delete(otpEntity);  // Clean up after successful verification
            verifiedEmails.add(email);  // Mark email as verified
            return true;
        }

        return false;  // OTP not found or doesn't match
    }

    public boolean wasOtpVerified(String email) {
        return verifiedEmails.contains(email);
    }

    public String generateOtp() {
        Random random = new Random();
        int otpValue = 100000 + random.nextInt(900000);
        return String.valueOf(otpValue);
    }
}
