package com.plotmarket.controller;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.plotmarket.model.PlotImage;
import com.plotmarket.repository.PlotImageRepository;

@RestController
@RequestMapping("/api")
public class ImageController {
	
	@Autowired
	private PlotImageRepository imageRepository;

	@GetMapping("/image/{id}")
	ResponseEntity<List<String>>getImageByPlotId(@PathVariable String id){
		
		List<PlotImage> list = imageRepository.getByPlotId(id);
		
		List<String> fileName=list.stream().map(PlotImage::getImagePath).distinct().collect(Collectors.toList());
		
		
		return ResponseEntity.ok(fileName);
	}
	
}
