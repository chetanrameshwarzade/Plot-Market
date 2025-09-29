package com.plotmarket.repository;

import java.util.List;

import com.plotmarket.dto.PlotFilterDTO;
import com.plotmarket.model.Plot;

public interface PlotRepositoryCustom{
	
	List<Plot> findByDynamicFilters(PlotFilterDTO filterDTO);

}
