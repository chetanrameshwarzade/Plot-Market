package com.plotmarket.elastic;

import org.springframework.stereotype.Component;

import com.plotmarket.model.Plot;

@Component
public class PlotMapper {
	public PlotDocument mapToDocument(Plot plot) {
		PlotDocument doc = new PlotDocument();
		doc.setId(plot.getId());
		doc.setSize(plot.getSize());
		doc.setPrice(plot.getPrice());
		doc.setShortDescription(plot.getShortDescription());
		doc.setLongDescription(plot.getLongDescription());
		doc.setPlotTypeName(plot.getPlotType() != null ? plot.getPlotType().getName() : null);
		doc.setSubTypeName(plot.getSubType() != null ? plot.getSubType().getName() : null);
		doc.setTags(plot.getTags());
		doc.setAmenities(plot.getAmenities());

		if (plot.getLocation() != null) {
			doc.setLocationName(plot.getLocation().getName());
			doc.setCity(plot.getLocation().getCity());
			doc.setState(plot.getLocation().getState());
			doc.setCountry(plot.getLocation().getCountry());
			doc.setPincode(plot.getLocation().getPincode());
		}

		return doc;
	}

}
