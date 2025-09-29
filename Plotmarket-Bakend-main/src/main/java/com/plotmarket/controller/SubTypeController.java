package com.plotmarket.controller;

import com.plotmarket.dto.SubTypeDTO;
import com.plotmarket.exception.ApiResponse;
import com.plotmarket.exception.ResourceNotFoundException;
import com.plotmarket.service.SubTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subtypes")
public class SubTypeController {

	@Autowired
	private SubTypeService subTypeService;

	@PostMapping
	public ResponseEntity<ApiResponse> createSubType(@RequestBody SubTypeDTO subTypeDTO) {
		try {
			subTypeService.createSubType(subTypeDTO);
			return new ResponseEntity<>(new ApiResponse("SubType added successfully", true), HttpStatus.CREATED);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to add SubType: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/{id}")
	public ResponseEntity<ApiResponse> updateSubType(@PathVariable String id, @RequestBody SubTypeDTO subTypeDTO) {
		try {
			SubTypeDTO updatedSubType = subTypeService.updateSubType(id, subTypeDTO);
			if (updatedSubType != null) {
				return new ResponseEntity<>(new ApiResponse("SubType updated successfully", true), HttpStatus.OK);
			} else {
				return new ResponseEntity<>(new ApiResponse("SubType not found with id: " + id, false),
						HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to update SubType: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<ApiResponse> deleteSubType(@PathVariable String id) {
		try {
			subTypeService.deleteSubType(id);
			return new ResponseEntity<>(new ApiResponse("SubType deleted successfully", true), HttpStatus.NO_CONTENT);
		} catch (ResourceNotFoundException e) {
			return new ResponseEntity<>(new ApiResponse("SubType not found with id: " + id, false),
					HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to delete SubType: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping("/{id}")
	public ResponseEntity<?> getSubTypeById(@PathVariable String id) {
		try {
			SubTypeDTO subTypeDTO = subTypeService.getSubTypeById(id);
			if (subTypeDTO != null) {
				return new ResponseEntity<>(subTypeDTO, HttpStatus.OK);
			} else {
				return new ResponseEntity<>(new ApiResponse("SubType not found with id: " + id, false),
						HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to fetch SubType: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping
	public ResponseEntity<?> getAllSubTypes() {
		try {
			List<SubTypeDTO> subTypes = subTypeService.getAllSubTypes();
			if (subTypes.isEmpty()) {
				return new ResponseEntity<>(new ApiResponse("No SubTypes found", false), HttpStatus.NO_CONTENT);
			}
			return new ResponseEntity<>(subTypes, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to fetch SubTypes: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping("/plot-type/{plotTypeId}")
	public ResponseEntity<?> getSubTypesByPlotTypeId(@PathVariable String plotTypeId) {
		try {
			List<SubTypeDTO> subTypes = subTypeService.getSubTypesByPlotTypeId(plotTypeId);
			if (subTypes.isEmpty()) {
				return new ResponseEntity<>(new ApiResponse("No SubTypes found for PlotType id: " + plotTypeId, false),
						HttpStatus.NO_CONTENT);
			}
			return new ResponseEntity<>(subTypes, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(
					new ApiResponse("Failed to fetch SubTypes by PlotType: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
}
