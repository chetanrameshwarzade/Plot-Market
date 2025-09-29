package com.plotmarket.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.plotmarket.model.LikedPlot;

public interface LikedPlotRepository extends JpaRepository<LikedPlot, String> {
	
	Optional<LikedPlot> findByUserIdAndPlotId(String userId, String plotId);


	List<LikedPlot> findAllByUserId(String userId);

	void deleteByUserIdAndPlotId(String userId, String plotId);

}
