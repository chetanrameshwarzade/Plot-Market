package com.plotmarket.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CompareResponse {

	private String plotId;
	private String size;
	private Double price;
	private String userName;
	private String plotTypeName;
	private String locationName;
	private String city;
}
