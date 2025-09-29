package com.plotmarket.service;

import java.util.List;
import java.util.UUID;

import com.plotmarket.dto.PlotInteractionRequestDto;
import com.plotmarket.dto.PlotResponseDTO;

public interface PlotInteractionService {

	void likePlot(String plotId, String username);

	void unlikePlot(String uuid, String username);

	void bookmarkPlot(String uuid,String username);

	void unbookmarkPlot(String uuid, String username);

	List<PlotResponseDTO> getLikedPlots(String userId);

	List<PlotResponseDTO> getBookmarkedPlots(String userId);


}
