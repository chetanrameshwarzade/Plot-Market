package com.plotmarket.repository;

import com.plotmarket.model.PlotType;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface PlotTypeRepository extends JpaRepository<PlotType, String> {
    // You can add custom query methods here if needed
    PlotType findByName(String name);
    
    @Query("SELECT pt, COUNT(p) FROM PlotType pt LEFT JOIN pt.plots p GROUP BY pt ORDER BY COUNT(p) DESC")
    List<Object[]> findPlotTypesByPopularity();

    
    

}
