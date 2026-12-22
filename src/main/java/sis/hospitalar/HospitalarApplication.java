package sis.hospitalar;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@ConfigurationPropertiesScan
@SpringBootApplication
public class HospitalarApplication {

	public static void main(String[] args) {
		SpringApplication.run(HospitalarApplication.class, args);
	}

}