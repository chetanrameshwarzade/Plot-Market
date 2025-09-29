package com.plotmarket.model;

import java.util.List;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "plot_types")
@Getter
@Setter
@NoArgsConstructor
public class PlotType {

	@Id
	private String id;

    @Column(nullable = false, unique = true)
    private String name;  // Type of plot (e.g., Residential, Commercial)

    // One plot type can have many plots
    @OneToMany(mappedBy = "plotType")
    @JsonIgnore
    private List<Plot> plots;
    

    @OneToMany(mappedBy = "plotType", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<SubType> subTypes;
     
}
