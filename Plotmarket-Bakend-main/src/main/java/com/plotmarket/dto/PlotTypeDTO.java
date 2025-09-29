package com.plotmarket.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PlotTypeDTO {

    private String id;
    private String name;  // Type of plot (e.g., Residential, Commercial)
    private Long plotCount;

    
}
