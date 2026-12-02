package com.touchhome.userservice.repository;



import com.touchhome.userservice.entity.Otp;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface OtpRepository extends JpaRepository<Otp,Integer> {

    Optional<Otp> findByEmail(String email);

    Optional<Otp>deleteByEmail(String email);

    @Transactional
    @Modifying
    @Query("DELETE FROM Otp o WHERE o.expiryTime < :now")
    void deleteAllExpiredOtps(LocalDateTime now);
}
