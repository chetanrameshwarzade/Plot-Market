package com.plotmarket.service.impl;

import com.plotmarket.dto.PlotTypeDTO;
import com.plotmarket.exception.ResourceNotFoundException;
import com.plotmarket.model.PlotType;
import com.plotmarket.repository.PlotTypeRepository;
import com.plotmarket.service.PlotTypeService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
public class PlotTypeServiceImpl implements PlotTypeService {

    @Autowired
    private PlotTypeRepository plotTypeRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public PlotTypeDTO createPlotType(PlotTypeDTO plotTypeDTO) {
        PlotType plotType = modelMapper.map(plotTypeDTO, PlotType.class);
        String generatedId = generatePlotTypeId();
        plotType.setId(generatedId);
        plotType = plotTypeRepository.save(plotType);
        return modelMapper.map(plotType, PlotTypeDTO.class);
    }

    @Override
    public PlotTypeDTO updatePlotType(String id, PlotTypeDTO plotTypeDTO) {
        PlotType plotType = plotTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("PlotType", "Id", id));
        plotType.setName(plotTypeDTO.getName());
        plotType = plotTypeRepository.save(plotType);
        return modelMapper.map(plotType, PlotTypeDTO.class);
    }

    @Override
    public void deletePlotType(String hexId) {
        PlotType plotType = plotTypeRepository.findById(hexId)
                .orElseThrow(() -> new ResourceNotFoundException("PlotType", "Id", hexId));
        plotTypeRepository.delete(plotType);
    }

    @Override
    public PlotTypeDTO getPlotTypeById(String id) {
        PlotType plotType = plotTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("PlotType", "Id", id));
        return modelMapper.map(plotType, PlotTypeDTO.class);
    }
    
    @Override
    public List<PlotTypeDTO> getAllPlotTypes() {
        return plotTypeRepository.findAll().stream()
            .map(pt -> new PlotTypeDTO(
                    String.valueOf(pt.getId()),   // convert ID to String as per your DTO
                    pt.getName(),
                    (long) pt.getPlots().size()   // assuming PlotType entity has `List<Plot> plots`
            ))
            .collect(Collectors.toList());
    }


    public List<PlotTypeDTO> getPopularPlotTypes() {
        List<Object[]> result = plotTypeRepository.findPlotTypesByPopularity();
        return result.stream()
                     .map(obj -> new PlotTypeDTO(
                         ((PlotType) obj[0]).getId(),
                         ((PlotType) obj[0]).getName(),
                         (Long) obj[1] // count of plots
                     ))
                     .collect(Collectors.toList());
    }


    private String generatePlotTypeId() {
        String id;
        do {
            int randomNumber = 100000 + new Random().nextInt(900000);
            id = "PT" + randomNumber;
        } while (plotTypeRepository.existsById(id));
        return id;
    }
}
