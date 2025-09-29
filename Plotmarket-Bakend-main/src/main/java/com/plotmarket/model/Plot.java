package com.plotmarket.model;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "plots")
@Getter
@Setter
@NoArgsConstructor
public class Plot {

	@Id
	private String id;

	// Size of the plot (e.g., in square meters)
	private String size;

	// Price of the plot
	private Double price;

	@ManyToOne
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private PlotStatus status = PlotStatus.REVIEW;

	// Many plots can belong to one plot type
	@ManyToOne
	@JoinColumn(name = "plot_type_id")
	@JsonIgnore
	private PlotType plotType;

	// Many plots can belong to one subtype
	@ManyToOne
	@JoinColumn(name = "sub_type_id")
	private SubType subType;

	@OneToOne(mappedBy = "plot", cascade = CascadeType.ALL)
	@JsonManagedReference
	private Location location;

	@OneToMany(mappedBy = "plot", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<PlotImage> images = new ArrayList<>();

	private String areaSqft;

	private String shortDescription;
	
	private String longDescription;
	
	private String reason;

	@ElementCollection
	@CollectionTable(name = "plot_tags", joinColumns = @JoinColumn(name = "plot_id"))
	@Column(name = "tag")
	private List<String> tags = new ArrayList<>();

	@ElementCollection
	@CollectionTable(name = "plot_amenities", joinColumns = @JoinColumn(name = "plot_id"))
	@Column(name = "amenity")
	private List<String> amenities = new ArrayList<>();

}
