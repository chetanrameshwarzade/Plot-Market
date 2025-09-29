package com.plotmarket.service.impl;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.plotmarket.dto.PlotStatusRequest;
import com.plotmarket.dto.PlotStatusResponse;
import com.plotmarket.model.Plot;
import com.plotmarket.model.PlotStatus;
import com.plotmarket.repository.PlotRepository;
import com.plotmarket.service.AdminService;

@Service
public class AdminServiceImpl implements AdminService {
	
	@Autowired
	private PlotRepository plotRepository;

	 public PlotStatusResponse updatePlotStatus(PlotStatusRequest request) {
	        Optional<Plot> optionalPlot = plotRepository.findById(request.getPlotId());

	        if (optionalPlot.isPresent()) {
	            Plot plot = optionalPlot.get();
	            plot.setStatus(request.getStatus());
	            plot.setReason(request.getReason());
	            plotRepository.save(plot);

	            return new PlotStatusResponse(
	                plot.getId(),
	                plot.getStatus(),
	                "Plot status updated successfully."
	            );
	        } else {
	            throw new RuntimeException("Plot not found with ID: " + request.getPlotId());
	        }
	    }

	
}
