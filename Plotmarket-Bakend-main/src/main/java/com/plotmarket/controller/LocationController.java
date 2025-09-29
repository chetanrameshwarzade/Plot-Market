package com.plotmarket.controller;

import com.plotmarket.dto.LocationDTO;
import com.plotmarket.exception.ApiResponse;
import com.plotmarket.exception.LocationResponse;
import com.plotmarket.service.LocationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/locations")
public class LocationController {

	@Autowired
	private LocationService locationService;

	@PostMapping
	public ResponseEntity<LocationResponse> createLocation(@RequestBody LocationDTO locationDTO) {
		try {
			LocationDTO createdLocation = locationService.createLocation(locationDTO);
			String id = createdLocation.getId().toString();
			return new ResponseEntity<>(new LocationResponse("Location Created Successfully", true, id),
					HttpStatus.CREATED);
		} catch (Exception e) {
			return new ResponseEntity<>(
					new LocationResponse("Failed to create location: " + e.getMessage(), false, null),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/{id}")
	public ResponseEntity<ApiResponse> updateLocation(@PathVariable String id, @RequestBody LocationDTO locationDTO) {
		try {
			LocationDTO updatedLocation = locationService.updateLocation(id, locationDTO);
			if (updatedLocation != null) {
				return new ResponseEntity<>(new ApiResponse("Location updated successfully", true), HttpStatus.OK);
			} else {
				return new ResponseEntity<>(new ApiResponse("Location not found", false), HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to update location: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<ApiResponse> deleteLocation(@PathVariable String id) {
		try {
			locationService.deleteLocation(id);
			return new ResponseEntity<>(new ApiResponse("Location deleted successfully", true), HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Location not found or could not be deleted", false),
					HttpStatus.NOT_FOUND);
		}
	}

	@GetMapping("/{id}")
	public ResponseEntity<?> getLocationById(@PathVariable String id) {
		try {
			LocationDTO locationDTO = locationService.getLocationById(id);
			if (locationDTO != null) {
				return new ResponseEntity<>(locationDTO, HttpStatus.OK);
			} else {
				return new ResponseEntity<>(new ApiResponse("Location not found", false), HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to fetch location: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping
	public ResponseEntity<?> getAllLocations() {
		try {
			List<LocationDTO> locations = locationService.getAllLocations();
			return new ResponseEntity<>(locations, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to fetch locations: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PostMapping("/check")
	public ResponseEntity<?> checkLocationExists(@RequestBody LocationDTO locationDTO) {
		try {
			if (locationDTO.getPlotId() == null) {
				return new ResponseEntity<>(new ApiResponse("Plot ID must not be null", false), HttpStatus.BAD_REQUEST);
			}

			String locationExist = locationService.checkLocationExist(locationDTO.getName(), locationDTO.getCity(),
					locationDTO.getState(), locationDTO.getCountry(), locationDTO.getPincode(),
					locationDTO.getPlotId());

			Map<String, String> response = new HashMap<>();
			response.put("id", locationExist);
			return new ResponseEntity<>(response, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to check location existence: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
}
