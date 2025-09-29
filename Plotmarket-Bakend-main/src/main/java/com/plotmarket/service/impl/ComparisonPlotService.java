package com.plotmarket.service.impl;

import org.springframework.stereotype.Service;

import com.plotmarket.dto.CompareResponse;
import com.plotmarket.model.ComparisonPlot;
import com.plotmarket.model.Plot;
import com.plotmarket.model.User;
import com.plotmarket.repository.ComparisonRepo;
import com.plotmarket.repository.PlotRepository;
import com.plotmarket.repository.UserRepository;

import jakarta.transaction.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComparisonPlotService {

	private final ComparisonRepo comparisonPlotRepository;
	private final UserRepository userRepository;
	private final PlotRepository plotRepository;

	public ComparisonPlotService(ComparisonRepo comparisonPlotRepository, UserRepository userRepository,
			PlotRepository plotRepository) {
		this.comparisonPlotRepository = comparisonPlotRepository;
		this.userRepository = userRepository;
		this.plotRepository = plotRepository;
	}

	/**
	 * Adds a plot to a user's comparison list. Avoids duplicates by checking
	 * existing entries.
	 */
	public void addToComparison(String userId, String plotId) {
		User user = userRepository.findById(userId)
				.orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

		Plot plot = plotRepository.findById(plotId)
				.orElseThrow(() -> new RuntimeException("Plot not found with ID: " + plotId));

		boolean alreadyExists = comparisonPlotRepository.existsByUserAndPlot(user, plot);
		if (alreadyExists) {
			return;
		}

		ComparisonPlot comparisonPlot = new ComparisonPlot();
		comparisonPlot.setUser(user);
		comparisonPlot.setPlot(plot);
		comparisonPlotRepository.save(comparisonPlot);
	}

	/**
	 * Retrieves all comparison plots for a given user as a list of DTOs.
	 */
	public List<CompareResponse> getComparisonList(String userId) {
		User user = userRepository.findById(userId)
				.orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

		List<ComparisonPlot> comparisonPlots = comparisonPlotRepository.findByUserId(user.getId());

		return comparisonPlots.stream().map(cp -> {
			Plot plot = cp.getPlot();

			CompareResponse response = new CompareResponse();
			response.setPlotId(plot.getId());
			response.setSize(plot.getSize());
			response.setPrice(plot.getPrice());
			response.setUserName(user.getName());
			response.setPlotTypeName(plot.getPlotType() != null ? plot.getPlotType().getName() : null);
			response.setLocationName(plot.getLocation() != null ? plot.getLocation().getName() : null);
			response.setCity(plot.getLocation() != null ? plot.getLocation().getCity() : null);

			return response;
		}).collect(Collectors.toList());
	}

	/**
	 * Removes a plot from a user's comparison list.
	 */
	@Transactional
	public void removeFromComparison(String userId, String plotId) {
		User user = userRepository.findById(userId)
				.orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

		Plot plot = plotRepository.findById(plotId)
				.orElseThrow(() -> new RuntimeException("Plot not found with ID: " + plotId));

		comparisonPlotRepository.deleteByUserAndPlot(user, plot);
	}
}
