package sis.hospitalar;

import org.springframework.boot.SpringApplication;

public class TestHospitalarApplication {

	public static void main(String[] args) {
		SpringApplication.from(HospitalarApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
