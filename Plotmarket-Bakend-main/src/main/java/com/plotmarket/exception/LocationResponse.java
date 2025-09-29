package com.plotmarket.exception;




import lombok.Getter;
import lombok.Setter;
@Getter
@Setter
public class LocationResponse {

	
	 private String message;
	    private boolean success;
	    private String id;

	    public LocationResponse(String message, boolean success, String id) {
	        this.message = message;
	        this.success = success;
	        this.id = id;
	    }
}
