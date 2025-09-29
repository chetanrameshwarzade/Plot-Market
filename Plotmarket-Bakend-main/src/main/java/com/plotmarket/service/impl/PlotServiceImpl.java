package com.plotmarket.service.impl;

import com.plotmarket.dto.PlotDTO;
import com.plotmarket.dto.PlotFilterDTO;
import com.plotmarket.dto.PlotResponseDTO;
import com.plotmarket.dto.PlotWithLocationRequestDTO;
import com.plotmarket.elastic.PlotDocument;
import com.plotmarket.elastic.PlotSearchService;
import com.plotmarket.exception.ResourceNotFoundException;
import com.plotmarket.model.Location;
import com.plotmarket.model.Plot;
import com.plotmarket.model.PlotImage;
import com.plotmarket.model.PlotStatus;
import com.plotmarket.model.PlotType;
import com.plotmarket.model.SubType;
import com.plotmarket.model.User;
import com.plotmarket.repository.LocationRepository;
import com.plotmarket.repository.PlotImageRepository;
import com.plotmarket.repository.PlotRepository;
import com.plotmarket.repository.PlotRepositoryCustom;
import com.plotmarket.repository.PlotTypeRepository;
import com.plotmarket.repository.SubTypeRepository;
import com.plotmarket.repository.UserRepository;
import com.plotmarket.service.PlotService;

import io.jsonwebtoken.io.IOException;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Paths;
import java.util.List;

import java.util.Random;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class PlotServiceImpl implements PlotService {

	@Autowired
	private PlotRepository plotRepository;

	@Autowired
	private ModelMapper modelMapper;

	@Autowired
	private PlotTypeRepository plotTypeRepository;

	@Autowired
	private SubTypeRepository subTypeRepository;

	@Autowired
	private UserRepository userRepository;

	@Autowired
	private LocationRepository locationRepository;

	@Autowired
	private PlotImageRepository plotImageRepository;

	@Autowired
	private PlotRepositoryCustom plotRepositoryCustom;
	
	@Autowired
	private PlotSearchService plotSearchService;


	  @Override
	    @Transactional
	    public PlotResponseDTO updatePlot(String plotId, PlotWithLocationRequestDTO request) {
	        Plot plot = plotRepository.findById(plotId)
	                .orElseThrow(() -> new RuntimeException("Plot not found"));

	        if (!plot.getStatus().equals(PlotStatus.REVIEW)) {
	            throw new RuntimeException("Only plots in REVIEW status can be updated");
	        }

	        // Update basic info
	        plot.setSize(request.getSize());
	        plot.setPrice(request.getPrice());
	        plot.setShortDescription(request.getShortDescription());
	        plot.setLongDescription(request.getLongDescription());
	        plot.setTags(request.getTags());
	        plot.setAmenities(request.getAmenities());

	        // Update location
	        Location loc = plot.getLocation();
	        loc.setName(request.getName());
	        loc.setCity(request.getCity());
	        loc.setState(request.getState());
	        loc.setCountry(request.getCountry());
	        loc.setPincode(request.getPincode());
	        loc.setAddressLine1(request.getAddressLine1());
	        loc.setAddressLine2(request.getAddressLine2());

	        // Update type / subtype
	        plot.setPlotType(plotTypeRepository.findById(request.getPlotTypeId())
	                .orElseThrow(() -> new RuntimeException("Plot type not found")));

	        plot.setSubType(subTypeRepository.findById(request.getSubTypeId())
	                .orElseThrow(() -> new RuntimeException("Sub type not found")));

	        plotRepository.save(plot);
	        locationRepository.save(loc);
	        
	        plotSearchService.indexPlot(plot);

	        return mapToPlotResponseDTO(plot);
	    }

	@Override
	public void deletePlot(String id) {

		plotRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Plot", "Id", id));
		// Delete plot by id
		plotRepository.deleteById(id);
		plotSearchService.deleteById(id);
	}

	@Override
	public PlotResponseDTO getPlotById(String id) {
		return plotRepository.findById(id).map(this::mapToPlotResponseDTO)
				.orElseThrow(() -> new ResourceNotFoundException("Plot", "Id", id));
	}

	@Override
	public List<PlotDTO> getAllPlots() {
		List<Plot> plots = plotRepository.findAll();

		return plots.stream().map(plot -> modelMapper.map(plot, PlotDTO.class)).collect(Collectors.toList());
	}

	@Override
	public List<PlotResponseDTO> getAllPlotDtos() {
		List<Plot> plots = plotRepository.findAll();

		// Filter only LIVE plots
		return plots.stream().filter(plot -> plot.getStatus() == PlotStatus.LIVE) // ✅ Only include LIVE plots
				.map(plot -> new PlotResponseDTO(plot.getId(), plot.getSize(), plot.getPrice(), plot.getStatus(),
						plot.getUser().getName(), plot.getUser().getEmail(),
						plot.getSubType() != null ? plot.getSubType().getName() : null,
						plot.getPlotType() != null ? plot.getPlotType().getName() : null,
						plot.getLocation() != null ? plot.getLocation().getName() : null,
						plot.getLocation() != null ? plot.getLocation().getCity() : null,
						plot.getLocation() != null ? plot.getLocation().getState() : null,
						plot.getLocation() != null ? plot.getLocation().getCountry() : null,
						plot.getLocation() != null ? plot.getLocation().getPincode() : null, plot.getTags(),
						plot.getAmenities()))
				.collect(Collectors.toList());
	}

	@Override
	@Transactional
	public void createPlotWithLocation(PlotWithLocationRequestDTO dto) {

		User user = userRepository.findById(dto.getUserId())
				.orElseThrow(() -> new ResourceNotFoundException("User", "Id", dto.getUserId()));

		PlotType plotType = plotTypeRepository.findById(dto.getPlotTypeId())
				.orElseThrow(() -> new ResourceNotFoundException("PlotType", "Id", dto.getPlotTypeId()));

		SubType subType = subTypeRepository.findById(dto.getSubTypeId())
				.orElseThrow(() -> new ResourceNotFoundException("SubType", "Id", dto.getSubTypeId()));

		// 1. Create and set up Plot
		Plot plot = new Plot();
		plot.setId(generatePlotId());
		plot.setSize(dto.getSize());
		plot.setPrice(dto.getPrice());
		plot.setStatus(PlotStatus.REVIEW);
		plot.setAreaSqft(dto.getAreaSqft());
		plot.setShortDescription(dto.getShortDescription());
		plot.setLongDescription(dto.getLongDescription());
		plot.setTags(dto.getTags());
		plot.setAmenities(dto.getAmenities());

		plot.setUser(user);
		plot.setPlotType(plotType);
		plot.setSubType(subType);

		Plot savedPlot = plotRepository.save(plot);

		Location location = new Location();
		location.setId(generateUniqueLocationId());
		location.setName(dto.getName());
		location.setCity(dto.getCity());
		location.setState(dto.getState());
		location.setCountry(dto.getCountry());
		location.setPincode(dto.getPincode());
		location.setMobileNumber(dto.getMobileNumber());
		location.setAddressLine1(dto.getAddressLine1());
		location.setAddressLine2(dto.getAddressLine2());
		location.setNearby(dto.getNearby());
		location.setPlot(savedPlot);

		Location savedLocation = locationRepository.save(location);
		

		savedPlot.setLocation(savedLocation);
		plotRepository.save(savedPlot);
		plotSearchService.indexPlot(savedPlot);
		if (dto.getImages() != null && !dto.getImages().isEmpty()) {
			String uploadDir = System.getProperty("user.dir") + File.separator + "uploads";

			File dir = new File(uploadDir);
			if (!dir.exists()) {
				dir.mkdirs();
			}

			for (MultipartFile file : dto.getImages()) {
				if (!file.isEmpty()) {
					try {
						String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
						String filePath = Paths.get(uploadDir, fileName).toString();

						File dest = new File(filePath);
						try {
							file.transferTo(dest);
						} catch (java.io.IOException e) {
							// TODO Auto-generated catch block
							e.printStackTrace();
						}

						PlotImage image = new PlotImage();
						image.setImageId(generateImageId());
						image.setImagePath(fileName);
						image.setFileName(file.getOriginalFilename());
						image.setPlot(savedPlot);
						plotImageRepository.save(image);

					} catch (IOException | IllegalStateException e) {
						throw new RuntimeException("Failed to save image file: " + e.getMessage(), e);
					}
				}
			}
		}

	}

	private PlotResponseDTO mapToPlotResponseDTO(Plot plot) {
		return new PlotResponseDTO(plot.getId(), plot.getSize(), plot.getPrice(), plot.getStatus(),
				plot.getUser().getName(), plot.getUser().getEmail(), plot.getSubType().getName(),
				plot.getPlotType().getName(), plot.getLocation().getName(), plot.getLocation().getCity(),
				plot.getLocation().getState(), plot.getLocation().getCountry(), plot.getLocation().getPincode(),
				plot.getTags(), plot.getAmenities());
	}

	@Override
	public List<PlotResponseDTO> getFilterPlot(PlotFilterDTO plotFilterDTO) {
		List<Plot> plots = plotRepositoryCustom.findByDynamicFilters(plotFilterDTO);

		return plots.stream()
				.map(plot -> new PlotResponseDTO(plot.getId(), plot.getSize(), plot.getPrice(), plot.getStatus(),
						plot.getUser() != null ? plot.getUser().getName() : null,
						plot.getUser() != null ? plot.getUser().getEmail() : null,
						plot.getSubType() != null ? plot.getSubType().getName() : null,
						plot.getPlotType() != null ? plot.getPlotType().getName() : null,
						plot.getLocation() != null ? plot.getLocation().getName() : null,
						plot.getLocation() != null ? plot.getLocation().getCity() : null,
						plot.getLocation() != null ? plot.getLocation().getState() : null,
						plot.getLocation() != null ? plot.getLocation().getCountry() : null,
						plot.getLocation() != null ? plot.getLocation().getPincode() : null, plot.getTags(),
						plot.getAmenities()))

				.collect(Collectors.toList());
	}

	@Override
	public List<PlotResponseDTO> getPlotByUser(String userId) {

		List<Plot> list = this.plotRepository.findByUserId(userId);

		return list.stream().map(plot -> {
			return new PlotResponseDTO(plot.getId(), plot.getSize(), plot.getPrice(), plot.getStatus(),

					plot.getUser() != null ? plot.getUser().getName() : null,
					plot.getUser() != null ? plot.getUser().getEmail() : null,

					plot.getSubType() != null ? plot.getSubType().getName() : null,
					plot.getPlotType() != null ? plot.getPlotType().getName() : null,

					plot.getLocation() != null ? plot.getLocation().getName() : null,
					plot.getLocation() != null ? plot.getLocation().getCity() : null,
					plot.getLocation() != null ? plot.getLocation().getState() : null,
					plot.getLocation() != null ? plot.getLocation().getCountry() : null,
					plot.getLocation() != null ? plot.getLocation().getPincode() : null, plot.getTags(),
					plot.getAmenities());
		}).collect(Collectors.toList());
	}

	private String generatePlotId() {
		String id;
		do {
			int random = 100000 + new Random().nextInt(900000);
			id = "P" + random;
		} while (plotRepository.existsById(id));
		return id;
	}

	public String generateUniqueLocationId() {
		String id;
		boolean exists;
		do {
			int randomNum = 100000 + new Random().nextInt(900000);
			id = "L" + randomNum;
			exists = locationRepository.existsById(id); // Check if ID already exists
		} while (exists);
		return id;
	}

	private String generateImageId() {
		String id;
		do {
			int random = 100000 + new Random().nextInt(900000);
			id = "I" + random;
		} while (plotImageRepository.existsById(id));
		return id;
	}

	@Override
	public long countPostedPlotsByUser(String userId) {
		// TODO Auto-generated method stub
		return plotRepository.countByUserId(userId);
	}

	@Override
	public List<PlotResponseDTO> getPlotsByStatus(PlotStatus plotStatus) {
		List<Plot> list = plotRepository.findByStatus(plotStatus);

		return list.stream().map(plot -> {
			return new PlotResponseDTO(plot.getId(), plot.getSize(), plot.getPrice(), plot.getStatus(),

					plot.getUser() != null ? plot.getUser().getName() : null,
					plot.getUser() != null ? plot.getUser().getEmail() : null,

					plot.getSubType() != null ? plot.getSubType().getName() : null,
					plot.getPlotType() != null ? plot.getPlotType().getName() : null,

					plot.getLocation() != null ? plot.getLocation().getName() : null,
					plot.getLocation() != null ? plot.getLocation().getCity() : null,
					plot.getLocation() != null ? plot.getLocation().getState() : null,
					plot.getLocation() != null ? plot.getLocation().getCountry() : null,
					plot.getLocation() != null ? plot.getLocation().getPincode() : null, plot.getTags(),
					plot.getAmenities());
		}).collect(Collectors.toList());

	}
	
	 @Override
	    public List<PlotResponseDTO> getPlotsByUserAndStatus(String userId, String statusStr) {
	        PlotStatus status;
	        try {
	            status = PlotStatus.valueOf(statusStr.toUpperCase());
	        } catch (IllegalArgumentException e) {
	            throw new RuntimeException("Invalid status: " + statusStr);
	        }

	        List<Plot> plots = plotRepository.findByUserIdAndStatus(userId, status);
	        return plots.stream().map(this::mapToPlotResponseDTO).collect(Collectors.toList());
	    }
	 
	 @Override
	 public List<PlotResponseDTO> getPlotsByPlotTypeId(String plotTypeId) {
	     List<Plot> plots = plotRepository.findByPlotTypeIdAndStatus(plotTypeId, PlotStatus.LIVE);

	     return plots.stream()
	             .map(plot -> modelMapper.map(plot, PlotResponseDTO.class))
	             .collect(Collectors.toList());
	 }



}
