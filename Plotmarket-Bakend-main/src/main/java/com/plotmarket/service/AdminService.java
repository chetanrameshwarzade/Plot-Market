package com.plotmarket.service;

import com.plotmarket.dto.PlotStatusRequest;
import com.plotmarket.dto.PlotStatusResponse;

public interface AdminService {
	
	PlotStatusResponse updatePlotStatus(PlotStatusRequest request);

}
