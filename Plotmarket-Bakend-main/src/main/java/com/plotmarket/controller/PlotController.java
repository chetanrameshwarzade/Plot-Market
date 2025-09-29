package com.plotmarket.controller;

import com.plotmarket.dto.PlotDTO;
import com.plotmarket.dto.PlotFilterDTO;
import com.plotmarket.dto.PlotResponseDTO;
import com.plotmarket.dto.PlotWithLocationRequestDTO;
import com.plotmarket.elastic.PlotDocument;
import com.plotmarket.elastic.PlotSearchService;
import com.plotmarket.exception.ApiResponse;
import com.plotmarket.exception.ResourceNotFoundException;
import com.plotmarket.model.Plot;
import com.plotmarket.model.PlotStatus;
import com.plotmarket.model.User;
import com.plotmarket.repository.UserRepository;
import com.plotmarket.security.JwtService;
import com.plotmarket.service.PlotService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/plots")
public class PlotController {

    @Autowired
    private PlotService plotService;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private UserRepository userRepository;
    


    @PostMapping("/with-location")
    public ResponseEntity<ApiResponse> createPlotWithLocation(@Valid @ModelAttribute PlotWithLocationRequestDTO dto) {
        if (dto.getPlotTypeId() == null || dto.getSubTypeId() == null) {
            return new ResponseEntity<>(new ApiResponse("Plot type or subtype ID not found", false),
                    HttpStatus.BAD_REQUEST);
        }

        plotService.createPlotWithLocation(dto);
        return new ResponseEntity<>(new ApiResponse("Plot Added Successfully", true), HttpStatus.OK);
    }

    @PutMapping("/{plotId}")
    public ResponseEntity<PlotResponseDTO> updatePlot(
            @PathVariable String plotId,
            @Valid @ModelAttribute PlotWithLocationRequestDTO request) {
        PlotResponseDTO updatedPlot = plotService.updatePlot(plotId, request);
        return ResponseEntity.ok(updatedPlot);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deletePlot(@PathVariable String id) {
        if (plotService.getPlotById(id) == null) {
            throw new ResourceNotFoundException("Plot", "ID", id);
        }
        plotService.deletePlot(id);
        return new ResponseEntity<>(new ApiResponse("Plot Deleted Successfully", true), HttpStatus.OK);
    }

    @GetMapping("allPlots/{id}")
    public PlotResponseDTO getPlotById(@PathVariable String id) {
        PlotResponseDTO plot = plotService.getPlotById(id);
        if (plot == null) {
            throw new ResourceNotFoundException("Plot", "ID", id);
        }
        return plot;
    }

    @GetMapping
    public ResponseEntity<List<PlotDTO>> getAllPlots() {
        List<PlotDTO> plots = plotService.getAllPlots();
        return new ResponseEntity<>(plots, HttpStatus.OK);
    }

    @GetMapping("/allPlots")
    public ResponseEntity<List<PlotResponseDTO>> getAllPlotDtos() {
        return ResponseEntity.ok(plotService.getAllPlotDtos());
    }

    @PostMapping("/filter")
    public ResponseEntity<List<PlotResponseDTO>> getFilterdPlot(@RequestBody PlotFilterDTO plotFilterDTO) {
        List<PlotResponseDTO> plot = this.plotService.getFilterPlot(plotFilterDTO);
        return new ResponseEntity<>(plot, HttpStatus.OK);
    }

    @GetMapping("/user")
    public ResponseEntity<List<PlotResponseDTO>> getByUsers(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        String token = header.substring(7);
        String username = jwtService.extractUserName(token);
        User user = this.userRepository.getUserIdByEmail(username);

        if (user == null || user.getId() == null) {
            throw new ResourceNotFoundException("User", "email", username);
        }

        List<PlotResponseDTO> list = this.plotService.getPlotByUser(user.getId());
        return new ResponseEntity<>(list, HttpStatus.OK);
    }

    @GetMapping("/count")
    public ResponseEntity<Map<String, Long>> countPostedPlots(@RequestParam String userId) {
        if (userRepository.findById(userId).isEmpty()) {
            throw new ResourceNotFoundException("User", "ID", userId);
        }
        long count = plotService.countPostedPlotsByUser(userId);
        return ResponseEntity.ok(Collections.singletonMap("count", count));
    }
    	
    @GetMapping("/user/by-status")
    public List<PlotResponseDTO> getUserPlotsByStatus(
            @RequestParam String userId,
            @RequestParam String status) {
        return plotService.getPlotsByUserAndStatus(userId, status);
    }
    
    @GetMapping("/by-plot-type-id")
    public ResponseEntity<?> getPlotsByPlotTypeId(@RequestParam String plotTypeId) {
        try {
            List<PlotResponseDTO> plots = plotService.getPlotsByPlotTypeId(plotTypeId);
            return new ResponseEntity<>(plots, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(
                new ApiResponse("Failed to fetch plots: " + e.getMessage(), false),
                HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }
    



}
