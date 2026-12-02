package com.example.OrderService.repository;

import com.example.OrderService.entity.OrderUpdate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface OrderUpdateRepository extends JpaRepository<OrderUpdate, UUID> {
}
