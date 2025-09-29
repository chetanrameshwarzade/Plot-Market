package com.plotmarket.dto;

import java.util.UUID;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LocationDTO {

    private String id;
    private String name;  // Name of the location (e.g., Area, Region)
    private String city;
    private String state;
    private String country;
    private String pincode;
    private String plotId;
}
