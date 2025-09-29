package com.plotmarket.controller;

import com.plotmarket.dto.PlotTypeDTO;
import com.plotmarket.exception.ApiResponse;
import com.plotmarket.service.PlotTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plottypes")
@CrossOrigin(origins = "http://localhost:3000")
public class PlotTypeController {

	@Autowired
	private PlotTypeService plotTypeService;

	@PostMapping
	public ResponseEntity<ApiResponse> createPlotType(@RequestBody PlotTypeDTO plotTypeDTO) {
		try {
			this.plotTypeService.createPlotType(plotTypeDTO);
			return new ResponseEntity<>(new ApiResponse("PlotType added successfully", true), HttpStatus.CREATED);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to add PlotType: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/{id}")
	public ResponseEntity<ApiResponse> updatePlotType(@PathVariable String id, @RequestBody PlotTypeDTO plotTypeDTO) {
		try {
			PlotTypeDTO updatedPlotType = plotTypeService.updatePlotType(id, plotTypeDTO);
			return updatedPlotType != null
					? new ResponseEntity<>(new ApiResponse("PlotType updated successfully", true), HttpStatus.OK)
					: new ResponseEntity<>(new ApiResponse("PlotType not found", false), HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to update PlotType: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<ApiResponse> deletePlotType(@PathVariable String id) {
		try {
			plotTypeService.deletePlotType(id);
			return new ResponseEntity<>(new ApiResponse("PlotType deleted successfully", true), HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("PlotType not found or could not be deleted", false),
					HttpStatus.NOT_FOUND);
		}
	}

	@GetMapping("/{id}")
	public ResponseEntity<?> getPlotTypeById(@PathVariable String id) {
		try {
			PlotTypeDTO plotTypeDTO = plotTypeService.getPlotTypeById(id);
			return plotTypeDTO != null ? new ResponseEntity<>(plotTypeDTO, HttpStatus.OK)
					: new ResponseEntity<>(new ApiResponse("PlotType not found", false), HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			return new ResponseEntity<>(new ApiResponse("Failed to fetch PlotType: " + e.getMessage(), false),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	  @GetMapping
	    public ResponseEntity<List<PlotTypeDTO>> getAllPlotTypes() {
	        try {
	            List<PlotTypeDTO> plotTypes = plotTypeService.getAllPlotTypes();
	            return ResponseEntity.ok(plotTypes);
	        } catch (Exception e) {
	            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
	        }
	    }

	@GetMapping("/popular")
	public ResponseEntity<?> getPopularPlotTypes() {
	    try {
	        List<PlotTypeDTO> popularPlotTypes = plotTypeService.getPopularPlotTypes();
	        return new ResponseEntity<>(popularPlotTypes, HttpStatus.OK);
	    } catch (Exception e) {
	        return new ResponseEntity<>(
	            new ApiResponse("Failed to fetch popular PlotTypes: " + e.getMessage(), false),
	            HttpStatus.INTERNAL_SERVER_ERROR
	        );
	    }
	}

}
