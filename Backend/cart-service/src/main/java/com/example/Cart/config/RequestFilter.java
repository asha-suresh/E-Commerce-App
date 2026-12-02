package com.example.Cart.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class RequestFilter implements Filter {

    @Override
    public void doFilter(ServletRequest servletRequest, ServletResponse servletResponse, FilterChain filterChain) throws IOException, ServletException {

        HttpServletRequest request = (HttpServletRequest) servletRequest;
        HttpServletResponse response = (HttpServletResponse) servletResponse;
        String customSecurity = request.getHeader("X-CUSTOM-SECURITY");

        if (customSecurity.equals("CART-SECRET-123")) {
            filterChain.doFilter(request,response);
            return;
        }
        throw new RuntimeException(" Invalid header");
    }
}
