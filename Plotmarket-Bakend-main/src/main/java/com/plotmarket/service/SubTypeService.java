package com.plotmarket.service;

import com.plotmarket.dto.SubTypeDTO;
import java.util.List;
import java.util.UUID;

public interface SubTypeService {

    SubTypeDTO createSubType(SubTypeDTO subTypeDTO);

    SubTypeDTO updateSubType(String id, SubTypeDTO subTypeDTO);

    void deleteSubType(String id);

    SubTypeDTO getSubTypeById(String id);

    List<SubTypeDTO> getAllSubTypes();
    
    List<SubTypeDTO> getSubTypesByPlotTypeId(String plotTypeId);
}
