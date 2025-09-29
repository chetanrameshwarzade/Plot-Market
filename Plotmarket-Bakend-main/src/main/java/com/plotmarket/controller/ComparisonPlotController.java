package com.plotmarket.controller;


import com.plotmarket.dto.CompareResponse;
import com.plotmarket.service.impl.ComparisonPlotService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comparison")
public class ComparisonPlotController {

    @Autowired
    private ComparisonPlotService comparisonPlotService;

    // Add a plot to the comparison list for a user
    @PostMapping("/add")
    public ResponseEntity<String> addToComparison(
            @RequestParam String userId,
            @RequestParam String plotId) {
        comparisonPlotService.addToComparison(userId, plotId);
        return ResponseEntity.ok("Plot added to comparison list.");
    }

    // Get comparison list of plots for a user
    @GetMapping("/list")
    public ResponseEntity<List<CompareResponse>> getComparisonList(@RequestParam String userId) {
        List<CompareResponse> comparisonList = comparisonPlotService.getComparisonList(userId);
        return ResponseEntity.ok(comparisonList);
    }

    // Remove a plot from the comparison list for a user
    @DeleteMapping("/remove")
    public ResponseEntity<String> removeFromComparison(
            @RequestParam String userId,
            @RequestParam String plotId) {
        comparisonPlotService.removeFromComparison(userId, plotId);
        return ResponseEntity.ok("Plot removed from comparison list.");
    }
}
