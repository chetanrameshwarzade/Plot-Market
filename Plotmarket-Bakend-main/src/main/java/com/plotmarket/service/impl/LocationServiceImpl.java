package com.plotmarket.service.impl;

import com.plotmarket.dto.LocationDTO;
import com.plotmarket.exception.ResourceNotFoundException;
import com.plotmarket.model.Location;
import com.plotmarket.model.Plot;
import com.plotmarket.repository.LocationRepository;
import com.plotmarket.repository.PlotRepository;
import com.plotmarket.service.LocationService;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class LocationServiceImpl implements LocationService {
 
	@Autowired
    private  PlotRepository plotRepository;
	
	@Autowired
    private  LocationRepository locationRepository;
	
	@Autowired
    private  ModelMapper modelMapper;



    @Override
    public LocationDTO createLocation(LocationDTO locationDTO) {
        if (locationDTO.getPlotId() == null) {
            throw new IllegalArgumentException("Plot ID is required");
        }

        Plot plot = plotRepository.findById(locationDTO.getPlotId())
                .orElseThrow(() -> new ResourceNotFoundException("Plot", "id", locationDTO.getPlotId()));

        // Map DTO to entity
        Location location = modelMapper.map(locationDTO, Location.class);
        location.setPlot(plot);

        Location savedLocation = locationRepository.save(location);

        // Map entity back to DTO and return
        return modelMapper.map(savedLocation, LocationDTO.class);
    }

    @Override
    public LocationDTO updateLocation(String id, LocationDTO locationDTO) {
        Location existingLocation = locationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Location", "id", id));

        // Update fields
        existingLocation.setName(locationDTO.getName());
        existingLocation.setCity(locationDTO.getCity());
        existingLocation.setState(locationDTO.getState());
        existingLocation.setCountry(locationDTO.getCountry());
        existingLocation.setPincode(locationDTO.getPincode());

        Location updatedLocation = locationRepository.save(existingLocation);

        return modelMapper.map(updatedLocation, LocationDTO.class);
    }

    @Override
    public void deleteLocation(String id) {
        Location location = locationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Location", "id", id));
        locationRepository.delete(location);
    }

    @Override
    public LocationDTO getLocationById(String id) {
        Location location = locationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Location", "id", id));
        return modelMapper.map(location, LocationDTO.class);
    }

    @Override
    public List<LocationDTO> getAllLocations() {
        List<Location> locations = locationRepository.findAll();
        return locations.stream()
                .map(location -> modelMapper.map(location, LocationDTO.class))
                .collect(Collectors.toList());
    }

    @Override
    public String checkLocationExist(String name, String city, String state, String country, String pincode, String plotId) {
        Plot plot = plotRepository.findById(plotId)
                .orElseThrow(() -> new ResourceNotFoundException("Plot", "id", plotId));

        Optional<Location> locationOpt = locationRepository.findByNameAndCityAndStateAndCountryAndPincode(
                name, city, state, country, pincode);

        if (locationOpt.isPresent()) {
            return locationOpt.get().getId();
        }

        Location newLocation = new Location();
        newLocation.setName(name);
        newLocation.setCity(city);
        newLocation.setState(state);
        newLocation.setCountry(country);
        newLocation.setPincode(pincode);
        newLocation.setPlot(plot);

        Location savedLocation = locationRepository.save(newLocation);
        return savedLocation.getId();
    }
}
