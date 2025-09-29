package com.plotmarket.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.plotmarket.model.ComparisonPlot;
import com.plotmarket.model.Plot;
import com.plotmarket.model.User;

public interface ComparisonRepo extends JpaRepository<ComparisonPlot, Long> {

	List<ComparisonPlot> findByUserId(String userId);

	boolean existsByUserAndPlot(User user, Plot plot);

	void deleteByUserAndPlot(User user, Plot plot);

}
