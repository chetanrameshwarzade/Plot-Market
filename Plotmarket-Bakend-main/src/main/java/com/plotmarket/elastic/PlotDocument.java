package com.plotmarket.elastic;

import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;

import com.plotmarket.model.Location;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.util.List;

@Document(indexName = "plots")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlotDocument {

    @Id
    private String id;

    private String size;
    private Double price;
    private String status;

    private String areaSqft;
    private String shortDescription;
    private String longDescription;
    private String reason;

    private List<String> tags;
    private List<String> amenities;

    private String plotTypeName;  // Flatten PlotType name
    private String subTypeName;   // Flatten SubType name

    // Location fields
    private String locationName;
    private String city;
    private String state;
    private String country;
    private String pincode;

    // User fields
    private String userName;      // From User name
    private String userEmail;     // From User email
}

