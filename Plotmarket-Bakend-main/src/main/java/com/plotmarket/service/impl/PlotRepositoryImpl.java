package com.plotmarket.service.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Repository;

import com.plotmarket.dto.PlotFilterDTO;
import com.plotmarket.model.Plot;
import com.plotmarket.repository.PlotRepositoryCustom;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

@Repository
public class PlotRepositoryImpl implements PlotRepositoryCustom {
	
	@PersistenceContext
    private EntityManager entityManager;

	@Override
	public List<Plot> findByDynamicFilters(PlotFilterDTO filterDTO) {
		
		CriteriaBuilder cb = entityManager.getCriteriaBuilder();
        CriteriaQuery<Plot> query = cb.createQuery(Plot.class);
        Root<Plot> plot = query.from(Plot.class);

        // Join for location if needed
        Join<Object, Object> locationJoin = plot.join("location", JoinType.LEFT);
        Join<Object, Object> plotTypeJoin = plot.join("plotType", JoinType.LEFT);

        List<Predicate> predicates = new ArrayList<>();

        if (filterDTO.getCity() != null && !filterDTO.getCity().isEmpty()) {
            predicates.add(cb.equal(locationJoin.get("city"), filterDTO.getCity()));
        }
        
        if (filterDTO.getPrice() != null) {
            predicates.add(cb.lessThanOrEqualTo(plot.get("price"), filterDTO.getPrice()));
        }

        if (filterDTO.getPlotTypeName() != null && !filterDTO.getPlotTypeName().isEmpty()) {
            predicates.add(cb.equal(plotTypeJoin.get("name"), filterDTO.getPlotTypeName()));
        }

        if (filterDTO.getSize() != null && !filterDTO.getSize().toString().isEmpty()) {
            predicates.add(cb.equal(plot.get("size"), filterDTO.getSize()));
        }

        query.where(cb.and(predicates.toArray(new Predicate[0])));

        return entityManager.createQuery(query).getResultList();
    }
	

}
