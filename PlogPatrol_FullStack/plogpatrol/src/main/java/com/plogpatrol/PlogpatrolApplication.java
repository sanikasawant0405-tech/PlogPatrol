package com.plogpatrol;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PlogpatrolApplication {

    public static void main(String[] args) {
       SpringApplication.run(PlogpatrolApplication.class, args);
        System.err.println("App Started...");
    }
}

