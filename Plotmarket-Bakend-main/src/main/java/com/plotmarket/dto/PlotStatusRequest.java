package com.plotmarket.dto;

import com.plotmarket.model.PlotStatus;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PlotStatusRequest {
	
	private String plotId;
	
	private PlotStatus status;
	
	private String reason;

}
