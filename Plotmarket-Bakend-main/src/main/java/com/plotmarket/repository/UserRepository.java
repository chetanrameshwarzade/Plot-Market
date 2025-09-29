package com.plotmarket.repository;

import com.plotmarket.model.User;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, String> {
    // You can add custom query methods here if needed
   User findByEmail(String email);
   
   User getUserIdByEmail(String email); 
    
}
