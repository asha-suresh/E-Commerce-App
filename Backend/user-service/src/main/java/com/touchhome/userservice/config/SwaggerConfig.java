package com.touchhome.userservice.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;


@Configuration
public class SwaggerConfig {


    @Bean
    public Contact createContact() {
        Contact contact = new Contact();
        contact.setName("asha suresh");
        contact.setEmail("chikkuasha915@gmail.com");
        return contact;
    }


    @Bean
    public OpenAPI customOpenAPI(Contact contact) {
        final String securitySchemeName = "bearerAuth";

        return new OpenAPI()
                .info(new Info()
                        .title(" Ecommerce App - User service")
                        .version("1.0.0")
                        .description("user management and authentication.")
                        .contact(contact)

                )
                //.servers(List.of("",""))
                // Add the global security lock icon to all endpoints
                .addSecurityItem(new SecurityRequirement().addList(securitySchemeName))
                // Define the security format (JWT Bearer Token)
                .components(new Components()
                        .addSecuritySchemes(securitySchemeName,
                                new SecurityScheme()
                                        .name(securitySchemeName)
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")));
    }
}
