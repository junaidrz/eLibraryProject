package com.elibrary;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class eLibraryApplication {

    public static void main(String[] args) {
        SpringApplication.run(eLibraryApplication.class, args);
    }
}
