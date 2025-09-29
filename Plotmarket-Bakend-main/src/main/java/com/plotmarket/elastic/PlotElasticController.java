package com.plotmarket.elastic;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.plotmarket.dto.PlotResponseDTO;
import com.plotmarket.exception.ApiResponse;
import com.plotmarket.service.PlotService;

@RestController
@RequestMapping("/api/elastic")
public class PlotElasticController {

	@Autowired
	private PlotSearchService plotSearchService;

	@Autowired
	private PlotService plotService;

	@GetMapping("/search/flexible")
	public ResponseEntity<List<PlotDocument>> flexibleSearch(@RequestParam String query) {
	    List<PlotDocument> results = plotSearchService.flexibleSearch(query);
	    return ResponseEntity.ok(results);
	}


	@DeleteMapping("/{id}")
	public ResponseEntity<?> deleteElasticPlotById(@PathVariable String id) {
		plotSearchService.deleteById(id);
		return ResponseEntity.ok(new ApiResponse("Plot deleted successfully", true));
	}

	@GetMapping("/getAll")
	public ResponseEntity<Iterable<PlotDocument>> getAllElasticPlots() {
		Iterable<PlotDocument> plots = plotSearchService.findAll();
		return ResponseEntity.ok(plots);
	}
	
	  @GetMapping("/search/paginated")
	    public ResponseEntity<List<PlotDocument>> searchPaginated(
	            @RequestParam String query,
	            @RequestParam(defaultValue = "0") int page,
	            @RequestParam(defaultValue = "10") int size,
	            @RequestParam(defaultValue = "price") String sortBy,
	            @RequestParam(defaultValue = "true") boolean asc
	    ) {
	        return ResponseEntity.ok(plotSearchService.flexibleSearchPaginated(query, page, size, sortBy, asc));
	    }
	  
	  @GetMapping("/city-suggest")
	    public ResponseEntity<List<String>> suggestCity(@RequestParam String partial) {
	        return ResponseEntity.ok(plotSearchService.citySuggestions(partial));
	    }

}
