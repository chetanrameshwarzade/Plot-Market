package com.plotmarket.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.constraints.*;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PlotWithLocationRequestDTO {

	// Plot fields
	@NotBlank(message = "Size is required")
	private String size;

	@NotNull(message = "Price is required")
	@Positive(message = "Price must be positive")
	private Double price;

	@NotBlank(message = "UserId is required")
	private String userId;

	// Additional Details
	@NotBlank(message = "Area (sqft) is required")
	private String areaSqft;

	@Pattern(regexp = "^[0-9]{10}$", message = "Mobile number must be 10 digits")
	private String mobileNumber;

	private String nearby;

	@NotBlank(message = "Address line 1 is required")
	private String addressLine1;

	private String addressLine2;

	// Location fields
	@NotBlank(message = "Location name is required")
	private String name;

	@NotBlank(message = "City is required")
	private String city;

	@NotBlank(message = "State is required")
	private String state;

	@NotBlank(message = "Country is required")
	private String country;

	@Pattern(regexp = "^[0-9]{6}$", message = "Pincode must be 6 digits")
	private String pincode;

	// Plot Type IDs
	@NotBlank(message = "Plot type is required")
	private String plotTypeId;

	@NotBlank(message = "Sub type is required")
	private String subTypeId;

	@NotBlank(message = "Short description is required")
	@Size(max = 255, message = "Short description can have max 255 characters")
	private String shortDescription;

	@NotBlank(message = "Long description is required")
	@Size(max = 2000, message = "Long description can have max 2000 characters")
	private String longDescription;

	// Uploaded images
	@Size(min = 1, message = "At least one image must be uploaded")
	private List<MultipartFile> images;

	private List<String> tags;

	private List<String> amenities;
}
