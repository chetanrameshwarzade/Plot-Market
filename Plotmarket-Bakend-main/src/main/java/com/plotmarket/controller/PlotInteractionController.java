package com.plotmarket.controller;

import com.plotmarket.dto.PlotInteractionRequestDto;
import com.plotmarket.dto.PlotResponseDTO;
import com.plotmarket.service.PlotInteractionService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/interaction")
public class PlotInteractionController {

    @Autowired
    private PlotInteractionService plotInteractionService;

    @PostMapping("/like")
    public ResponseEntity<String> likePlot(@RequestBody PlotInteractionRequestDto dto, Principal principal) {
        plotInteractionService.likePlot(dto.getPlotId(), principal.getName());
        return ResponseEntity.ok("Plot liked successfully");
    }


    @DeleteMapping("/like")
    public ResponseEntity<String> unlikePlot(@RequestBody PlotInteractionRequestDto dto, Principal principal) {
        plotInteractionService.unlikePlot(dto.getPlotId(), principal.getName());
        return ResponseEntity.ok("Plot unliked successfully");
    }

    @PostMapping("/bookmark")
    public ResponseEntity<String> bookmarkPlot(@RequestBody PlotInteractionRequestDto dto, Principal principal) {
        plotInteractionService.bookmarkPlot(dto.getPlotId(),principal.getName());
        return ResponseEntity.ok("Plot bookmarked successfully");
    }

    @DeleteMapping("/bookmark")
    public ResponseEntity<String> unbookmarkPlot(@RequestBody PlotInteractionRequestDto dto, Principal principal) {
        plotInteractionService.unbookmarkPlot(dto.getPlotId(),principal.getName());
        return ResponseEntity.ok("Plot unbookmarked successfully");
    }

    @GetMapping("/liked")
    public ResponseEntity<List<PlotResponseDTO>> getLikedPlots(@RequestParam String userId) {
        List<PlotResponseDTO> likedPlots = plotInteractionService.getLikedPlots(userId);
        return ResponseEntity.ok(likedPlots);
    }

    @GetMapping("/bookmarked")
    public ResponseEntity<List<PlotResponseDTO>> getBookmarkedPlots(@RequestParam String userId) {
        List<PlotResponseDTO> bookmarkedPlots = plotInteractionService.getBookmarkedPlots(userId);
        return ResponseEntity.ok(bookmarkedPlots);
    }
    


}
