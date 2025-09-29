package com.plotmarket.elastic;

import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
import org.springframework.data.elasticsearch.core.SearchHits;
import org.springframework.data.elasticsearch.core.query.Criteria;
import org.springframework.data.elasticsearch.core.query.CriteriaQuery;
import org.springframework.stereotype.Service;

import com.plotmarket.model.Plot;

@Service
public class PlotSearchService {

    @Autowired
    private PlotDocumentRepository plotDocumentRepository;

    @Autowired
    private PlotMapper plotMapper;

    @Autowired
    private ElasticsearchOperations elasticsearchOperations;

    // Save or update a plot to the index
    public void indexPlot(Plot plot) {
        PlotDocument document = plotMapper.mapToDocument(plot);
        plotDocumentRepository.save(document);
    }

    // Delete by ID
    public void deleteById(String id) {
        plotDocumentRepository.deleteById(id);
    }

    // Get all indexed plots
    public Iterable<PlotDocument> findAll() {
        return plotDocumentRepository.findAll();
    }

    // Flexible search with optional filters
    public List<PlotDocument> flexibleSearch(String rawQuery) {
        Criteria criteria = buildCriteria(rawQuery);
        CriteriaQuery query = new CriteriaQuery(criteria);
        SearchHits<PlotDocument> hits = elasticsearchOperations.search(query, PlotDocument.class);
        return hits.stream().map(hit -> hit.getContent()).toList();
    }

    // Search with pagination + sorting
    public List<PlotDocument> flexibleSearchPaginated(String rawQuery, int page, int size, String sortBy, boolean asc) {
        Criteria criteria = buildCriteria(rawQuery);
        CriteriaQuery query = new CriteriaQuery(criteria)
                .setPageable(PageRequest.of(page, size, asc ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending()));
        SearchHits<PlotDocument> hits = elasticsearchOperations.search(query, PlotDocument.class);
        return hits.stream().map(hit -> hit.getContent()).toList();
    }

    // Autocomplete city suggestions
    public List<String> citySuggestions(String partial) {
        Criteria criteria = new Criteria("city").startsWith(partial);
        CriteriaQuery query = new CriteriaQuery(criteria).setPageable(PageRequest.of(0, 10));
        SearchHits<PlotDocument> hits = elasticsearchOperations.search(query, PlotDocument.class);
        return hits.stream().map(hit -> hit.getContent().getCity()).distinct().toList();
    }

    // --- Helper methods ---
    private Criteria buildCriteria(String rawQuery) {
        String city = extractCity(rawQuery);
        String plotType = extractPlotType(rawQuery);
        Double minPrice = extractMinPrice(rawQuery);
        Double maxPrice = extractMaxPrice(rawQuery);

        Criteria criteria = new Criteria();

        // Price filtering is most important — start with it
        if (minPrice != null || maxPrice != null) {
            Criteria priceCriteria = new Criteria("price");
            if (minPrice != null) priceCriteria = priceCriteria.greaterThanEqual(minPrice);
            if (maxPrice != null) priceCriteria = priceCriteria.lessThanEqual(maxPrice);
            criteria = criteria.and(priceCriteria);
        }

        // Then add structured filters
        if (plotType != null) {
            criteria = criteria.and(new Criteria("plotTypeName.keyword").is(plotType));
        }

        if (city != null) {
            criteria = criteria.and(new Criteria("city.keyword").is(city));
        }

        // Then fallback to keyword search only if no structured filters applied
        if (rawQuery != null && !rawQuery.isBlank() &&
            plotType == null && city == null && minPrice == null && maxPrice == null) {

            Criteria keywordCriteria = new Criteria("shortDescription").matches(rawQuery)
                    .or(new Criteria("longDescription").matches(rawQuery))
                    .or(new Criteria("tags").matches(rawQuery))
                    .or(new Criteria("amenities").matches(rawQuery))
                    .or(new Criteria("plotTypeName").matches(rawQuery))
                    .or(new Criteria("subTypeName").matches(rawQuery))
                    .or(new Criteria("locationName").matches(rawQuery))
                    .or(new Criteria("city").matches(rawQuery))
                    .or(new Criteria("state").matches(rawQuery))
                    .or(new Criteria("country").matches(rawQuery))
                    .or(new Criteria("userName").matches(rawQuery))
                    .or(new Criteria("userEmail").matches(rawQuery));

            criteria = criteria.and(keywordCriteria);
        }

        return criteria;
    }

    private String extractPlotType(String query) {
        if (query == null) return null;
        String[] types = {"Residential", "Commercial", "Industrial"};
        for (String type : types) {
            if (query.toLowerCase().contains(type.toLowerCase())) return type;
        }
        return null;
    }

    private String extractCity(String query) {
        if (query == null) return null;
        Pattern p = Pattern.compile("in ([a-zA-Z ]+)", Pattern.CASE_INSENSITIVE);
        Matcher m = p.matcher(query);
        return m.find() ? capitalizeWords(m.group(1).trim()) : null;
    }

    private Double extractMaxPrice(String query) {
        if (query == null) return null;
        Pattern p = Pattern.compile("under (\\d+)( lakh)?", Pattern.CASE_INSENSITIVE);
        Matcher m = p.matcher(query);
        if (m.find()) {
            double price = Double.parseDouble(m.group(1));
            return (m.group(2) != null) ? price * 100_000 : price;
        }
        return null;
    }

    private Double extractMinPrice(String query) {
        if (query == null) return null;
        Pattern p = Pattern.compile("above (\\d+)( lakh)?", Pattern.CASE_INSENSITIVE);
        Matcher m = p.matcher(query);
        if (m.find()) {
            double price = Double.parseDouble(m.group(1));
            return (m.group(2) != null) ? price * 100_000 : price;
        }
        return null;
    }

    private String capitalizeWords(String input) {
        if (input == null || input.isEmpty()) return input;
        String[] parts = input.split("\\s+");
        StringBuilder sb = new StringBuilder();
        for (String part : parts) {
            sb.append(part.substring(0, 1).toUpperCase())
              .append(part.substring(1).toLowerCase())
              .append(" ");
        }
        return sb.toString().trim();
    }
}
