package com.example.Cart;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.util.UUID;

@SpringBootApplication
public class CartApplication {

	public static void main(String[] args) {
		String headerToken = "my header token is -" + UUID.randomUUID();
		System.out.println(headerToken);

		SpringApplication.run(CartApplication.class, args);
	}

}
