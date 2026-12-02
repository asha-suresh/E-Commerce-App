package com.example.Cart.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;
import java.util.UUID;

@Configuration
public class HeaderConfig {

   @Bean
   public HeaderDetail headerDetail(){
       return new HeaderDetail(UUID.randomUUID());
   }

     public static class HeaderDetail{
        private UUID headersecret;
        private LocalDateTime createdAt;

         public HeaderDetail(UUID headersecret) {
             this.createdAt= LocalDateTime.now();
             this.headersecret = headersecret;
         }

         public UUID getHeadersecret() {
             return headersecret;
         }

         public void setHeadersecret(UUID headersecret) {
             this.headersecret = headersecret;
         }

         public LocalDateTime getCreatedAt() {
             return createdAt;
         }

         public void setCreatedAt(LocalDateTime createdAt) {
             this.createdAt = createdAt;
         }
     }


}
