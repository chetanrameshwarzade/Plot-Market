package com.plotmarket.service;

import com.plotmarket.dto.LocationDTO;

import java.util.List;
import java.util.UUID;

public interface LocationService {

    LocationDTO createLocation(LocationDTO locationDTO);

    LocationDTO updateLocation(String id, LocationDTO locationDTO);

    void deleteLocation(String id);

    LocationDTO getLocationById(String id);

    List<LocationDTO> getAllLocations();

    String checkLocationExist(String name, String city, String state, String country, String pincode, String plotId);
    
    
}
