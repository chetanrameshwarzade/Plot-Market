package com.plotmarket.service;

import com.plotmarket.dto.PlotDTO;
import com.plotmarket.dto.PlotFilterDTO;
import com.plotmarket.dto.PlotResponseDTO;
import com.plotmarket.dto.PlotWithLocationRequestDTO;
import com.plotmarket.model.Plot;
import com.plotmarket.model.PlotStatus;

import java.util.List;
import java.util.UUID;



public interface PlotService {


	PlotResponseDTO updatePlot(String plotId, PlotWithLocationRequestDTO request);

	void deletePlot(String id);

	PlotResponseDTO getPlotById(String id);

	List<PlotResponseDTO> getAllPlotDtos();

	List<PlotDTO> getAllPlots();
	
	void createPlotWithLocation(PlotWithLocationRequestDTO requestDTO);

	List<PlotResponseDTO> getFilterPlot(PlotFilterDTO plotFilterDTO);

	List<PlotResponseDTO> getPlotByUser(String userId);
	
	long countPostedPlotsByUser(String userId);

	List<PlotResponseDTO> getPlotsByStatus(PlotStatus plotStatus);
	
	List<PlotResponseDTO> getPlotsByUserAndStatus(String userId, String status);

	List<PlotResponseDTO> getPlotsByPlotTypeId(String plotTypeId);
	

	
}
