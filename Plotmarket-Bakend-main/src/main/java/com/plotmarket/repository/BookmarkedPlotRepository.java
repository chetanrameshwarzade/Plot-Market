package com.plotmarket.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.plotmarket.model.BookmarkedPlot;

public interface BookmarkedPlotRepository extends JpaRepository<BookmarkedPlot, String> {
	
	Optional<BookmarkedPlot> findByUserIdAndPlotId(String userId, String plotId);

	List<BookmarkedPlot> findAllByUserId(String userId);

	void deleteByUserIdAndPlotId(String userId, String plotId);
	


}