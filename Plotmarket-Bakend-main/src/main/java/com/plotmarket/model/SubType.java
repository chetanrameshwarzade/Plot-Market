package com.plotmarket.model;

import java.util.List;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "sub_types")
@Getter
@Setter
@NoArgsConstructor
public class SubType {

	@Id
	private String id;

    @Column(nullable = false, unique = true)
    private String name;  // Name of the subtype (e.g., Apartment, Land)

    // One subtype can be associated with many plots
    @OneToMany(mappedBy = "subType")
    @JsonIgnore
    private List<Plot> plots;
    
    @ManyToOne
    @JoinColumn(name = "plot_type_id", nullable = false)
    private PlotType plotType;
}
