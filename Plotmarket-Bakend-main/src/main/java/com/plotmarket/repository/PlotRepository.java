package com.plotmarket.repository;

import com.plotmarket.dto.PlotResponseDTO;
import com.plotmarket.model.Plot;
import com.plotmarket.model.PlotStatus;
import com.plotmarket.model.PlotType;
import com.plotmarket.model.SubType;
import com.plotmarket.model.User;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface PlotRepository extends JpaRepository<Plot, String> {
	// You can add custom query methods here if needed
	List<Plot> findByStatus(String status);

	List<Plot> findByLocationId(String locationId);

	List<Plot> findByPlotTypeId(String plotTypeId);

	List<Plot> findBySubTypeId(String subTypeId);
	
	List<Plot> findByUserId(String userId); 

	Optional<Plot> findBySizeAndPriceAndStatusAndPlotTypeAndSubTypeAndUser(String size, Double price, String status,
			PlotType plotType, SubType subType, User user);
	
	  @Query("SELECT p FROM Plot p JOIN p.location l " +
	           "WHERE (:size IS NULL OR p.size = :size) " +
	           "AND (:price IS NULL OR p.price <= :price) " +
	           "AND (:plotTypeName IS NULL OR p.plotType.name = :plotTypeName) " +
	           "AND (:city IS NULL OR l.city = :city)")
	    List<Plot> findByFilters(
	        @Param("size") String size,
	        @Param("price") Integer price,
	        @Param("plotTypeName") String plotTypeName,
	        @Param("city") String city
	    );
	  
	  @Query("SELECT COUNT(p) FROM Plot p WHERE p.user.id = :userId")
	  long countByUserId(@Param("userId") String userId);

	  List<Plot> findByStatus(PlotStatus status);
	  
	  List<Plot> findByUserIdAndStatus(String userId, PlotStatus status);
	  
	  List<Plot> findByPlotTypeIdAndStatus(String plotTypeId, PlotStatus status);



}
