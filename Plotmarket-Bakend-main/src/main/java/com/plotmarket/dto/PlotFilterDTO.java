package com.plotmarket.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PlotFilterDTO {
	
	private Integer size;
    private Integer price;
    private String plotTypeName;
    private String city;


}
