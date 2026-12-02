package com.touchhome.userservice.repository;

import com.touchhome.userservice.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID>{
    Optional<User> findAllByUsername(String userName);
    Optional<User> findByEmail(String email);
    Optional<String> findEmailByUserId(UUID userId);
    Optional<String> findUserNameByUserId(UUID userId);

}
