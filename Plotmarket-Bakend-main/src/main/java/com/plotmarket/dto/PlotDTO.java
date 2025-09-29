package com.plotmarket.dto;



import com.plotmarket.model.PlotStatus;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PlotDTO {

    private String id;
    private String size;
    private Double price;
    private PlotStatus status;
    private String plotTypeId;  // ID of the related PlotType
    private String subTypeId;   // ID of the related SubType 
}
