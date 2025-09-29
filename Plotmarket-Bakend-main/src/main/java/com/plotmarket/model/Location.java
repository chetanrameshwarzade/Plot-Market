package com.plotmarket.model;

import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "locations")
@Getter
@Setter
@NoArgsConstructor
public class Location {
	
	@Id
	private String id;

    @Column(nullable = false, unique = true)
    private String name;  // Name of the location (e.g., Area, Region)

    @Column(nullable = false)
    private String city;  // City name

    @Column(nullable = false)
    private String state;  // State name

    @Column(nullable = false)
    private String country;  // Country name

    @Column(nullable = false)
    private String pincode;  // Pincode/Postal Code

    @OneToOne
    @JoinColumn(name = "plot_id", unique = true)
    @JsonBackReference
    private Plot plot;
    
    // Additional Details
    
    private String mobileNumber;
    
    private String nearby;
    
    private String addressLine1;
    
    private String addressLine2;

}
