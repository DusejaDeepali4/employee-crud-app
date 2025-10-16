package com.employee;

import org.modelmapper.Conditions;
import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.boot.*;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
@SpringBootApplication
public class EmployeeApplication {
    public static void main(String[] args) {
    	SpringApplication.run(EmployeeApplication.class, args);
    	}
    @Bean
    public ModelMapper modelmapper() {
    	ModelMapper modelMapper=new ModelMapper();
    	modelMapper.getConfiguration()
    	.setMatchingStrategy(MatchingStrategies.STRICT)
    	.setPropertyCondition(Conditions.isNotNull());
    	return modelMapper;
    }
}
