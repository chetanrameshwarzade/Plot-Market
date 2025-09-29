package com.plotmarket.service;

import com.plotmarket.dto.PlotTypeDTO;

import java.util.List;
import java.util.UUID;

public interface PlotTypeService {

    PlotTypeDTO createPlotType(PlotTypeDTO plotTypeDTO);

    PlotTypeDTO updatePlotType(String id, PlotTypeDTO plotTypeDTO);

    void deletePlotType(String id);

    PlotTypeDTO getPlotTypeById(String id);
    
    List<PlotTypeDTO> getAllPlotTypes();


	List<PlotTypeDTO> getPopularPlotTypes();
}
