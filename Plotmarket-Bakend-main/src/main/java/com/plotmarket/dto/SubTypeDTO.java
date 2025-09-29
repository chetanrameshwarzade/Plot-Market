package com.plotmarket.dto;

import java.util.UUID;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SubTypeDTO {

    private String id;
    private String name;  // Name of the subtype (e.g., Apartment, Land)
    private String plotTypeId;  // ID of the related PlotType
    private String plotTypeName;
}
