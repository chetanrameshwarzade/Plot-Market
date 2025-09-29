package com.plotmarket.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.plotmarket.dto.PlotResponseDTO;
import com.plotmarket.dto.PlotStatusRequest;
import com.plotmarket.dto.PlotStatusResponse;
import com.plotmarket.model.Plot;
import com.plotmarket.model.PlotStatus;
import com.plotmarket.service.AdminService;
import com.plotmarket.service.PlotService;

@RestController
@RequestMapping("api/admin")
public class AdminController {

	@Autowired
	private PlotService plotService;
	
	@Autowired
	private AdminService adminService;

	@GetMapping("/by-status")
	public ResponseEntity<List<PlotResponseDTO>> getPlotsByStatus(@RequestParam String status) {
		List<PlotResponseDTO> plots; // Declare variable once here

		if (status.equalsIgnoreCase("ALL")) {
			// Fetch all plots as DTOs directly
			plots = plotService.getAllPlotDtos();
		} else {
			try {
				PlotStatus plotStatus = PlotStatus.valueOf(status.toUpperCase());
				// Fetch plots by status as DTOs directly
				plots = plotService.getPlotsByStatus(plotStatus);
			} catch (IllegalArgumentException e) {
				return ResponseEntity.badRequest().build(); // invalid status
			}
		}

		// No need for extra mapping if your service already returns PlotResponseDTO
		return ResponseEntity.ok(plots);
	}

	  @PutMapping("/plot/status")
	    public PlotStatusResponse changePlotStatus(@RequestBody PlotStatusRequest request) {
	        return adminService.updatePlotStatus(request);
	    }

}
