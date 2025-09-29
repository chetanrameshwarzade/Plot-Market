package com.plotmarket.repository;

import com.plotmarket.model.SubType;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SubTypeRepository extends JpaRepository<SubType, String> {
    // You can add custom query methods here if needed
    SubType findByName(String name);
    
    List<SubType> findByPlotTypeId(String plotTypeId);
    
}
