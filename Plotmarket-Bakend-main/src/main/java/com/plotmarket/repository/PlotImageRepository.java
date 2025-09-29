package com.plotmarket.repository;

import com.plotmarket.model.PlotImage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PlotImageRepository extends JpaRepository<PlotImage, String> {
	
	List<PlotImage> getByPlotId(String plotId);
		
}
