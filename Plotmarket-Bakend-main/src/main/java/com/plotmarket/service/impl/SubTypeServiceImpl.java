package com.plotmarket.service.impl;

import com.plotmarket.dto.SubTypeDTO;
import com.plotmarket.exception.ResourceNotFoundException;
import com.plotmarket.model.SubType;
import com.plotmarket.repository.SubTypeRepository;
import com.plotmarket.service.SubTypeService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
public class SubTypeServiceImpl implements SubTypeService {

    @Autowired
    private SubTypeRepository subTypeRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public SubTypeDTO createSubType(SubTypeDTO subTypeDTO) {
        SubType subType = modelMapper.map(subTypeDTO, SubType.class);

        String generatedId = generateSubTypeId();
        subType.setId(generatedId);

        subType = subTypeRepository.save(subType);

        return modelMapper.map(subType, SubTypeDTO.class);
    }

    private String generateSubTypeId() {
        String id;
        do {
            int randomNumber = 100000 + new Random().nextInt(900000);
            id = "S" + randomNumber;
        } while (subTypeRepository.existsById(id));
        return id;
    }

    @Override
    public SubTypeDTO updateSubType(String id, SubTypeDTO subTypeDTO) {
        SubType subType = subTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("SubType", "Id", id));

        subType.setName(subTypeDTO.getName());

        subType = subTypeRepository.save(subType);

        return modelMapper.map(subType, SubTypeDTO.class);
    }

    @Override
    public void deleteSubType(String id) {
        SubType subType = subTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("SubType", "Id", id));
        subTypeRepository.delete(subType);
    }

    @Override
    public SubTypeDTO getSubTypeById(String id) {
        SubType subType = subTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("SubType", "Id", id));
        return modelMapper.map(subType, SubTypeDTO.class);
    }

    @Override
    public List<SubTypeDTO> getAllSubTypes() {
        List<SubType> subTypes = subTypeRepository.findAll();

        return subTypes.stream()
                .map(subType -> modelMapper.map(subType, SubTypeDTO.class))
                .collect(Collectors.toList());
    }

    @Override
    public List<SubTypeDTO> getSubTypesByPlotTypeId(String plotTypeId) {
        List<SubType> list = subTypeRepository.findByPlotTypeId(plotTypeId);

        return list.stream()
                .map(subType -> {
                    SubTypeDTO dto = modelMapper.map(subType, SubTypeDTO.class);
                    if (subType.getPlotType() != null) {
                        dto.setPlotTypeId(subType.getPlotType().getId());
                        dto.setPlotTypeName(subType.getPlotType().getName());
                    }
                    return dto;
                })
                .collect(Collectors.toList());
    }
}
