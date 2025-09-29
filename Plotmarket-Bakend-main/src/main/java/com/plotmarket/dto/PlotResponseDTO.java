package com.plotmarket.dto;

import java.util.List;

import com.plotmarket.model.PlotStatus;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PlotResponseDTO {

	private String id;
	private String size;
	private Double price;
	private PlotStatus status;

	private String userName;
	private String userEmail;

	private String subTypeName;
	private String plotTypeName;

	private String locationName;
	private String city;
	private String state;
	private String country;
	private String pincode;
	private List<String> tags;
	private List<String> amenities;
	

}
