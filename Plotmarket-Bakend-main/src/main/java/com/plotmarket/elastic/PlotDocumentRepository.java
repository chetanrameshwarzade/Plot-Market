package com.plotmarket.elastic;

import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlotDocumentRepository extends ElasticsearchRepository<PlotDocument, String> {
	
	
    
}
