package com.plotmarket.repository;


import com.plotmarket.model.Location;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LocationRepository extends JpaRepository<Location, String> {
    // You can add custom query methods here if needed
    
	Optional<Location> findByNameAndCityAndStateAndCountryAndPincode(
            String name, String city, String state, String country, String pincode);
}
