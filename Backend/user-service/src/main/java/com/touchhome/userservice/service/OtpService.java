package com.touchhome.userservice.service;


import com.touchhome.userservice.dto.RequestEmail;
import com.touchhome.userservice.entity.Otp;
import com.touchhome.userservice.repository.OtpRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Optional;


@Service
public class OtpService {

    public static final int INT = 100000;
    public static final int BOUND = 900000;

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private RestTemplate restTemplate;



    SecureRandom random = new SecureRandom();



    //GENERATE OTP
    public void generateOtp(String email,String name){

        //delete any otp exist in the db
        otpRepository.deleteByEmail(email);

        int otp = INT + random.nextInt(BOUND);

        Otp otpEntity= new Otp(otp,email, LocalDateTime.now().plusMinutes(5),false);

        otpRepository.save(otpEntity);

        RequestEmail sendRequest= new RequestEmail();
        sendRequest.setEmail(email);
        sendRequest.setOtp(otp);
        sendRequest.setName(name);

//      replace with kafka
        restTemplate.postForObject("http://USER-SERVICE/api/email/send",sendRequest,Void.class);

    }

    public boolean verifyOtp(String email, int inputOtp){

        Optional<Otp> otp = otpRepository.findByEmail(email);
                if(otp.get().getOtp()==0){
                    throw new RuntimeException(" otp not found");
                }

                //check mismatched
                if(otp.get().getOtp()!=inputOtp){
                    throw new RuntimeException("Invalid Otp");
                }

                // check expiry
                if(otp.get().getExpiryTime().isBefore(LocalDateTime.now())){

                    otpRepository.deleteByEmail(email);
                    throw new RuntimeException("Otp Expired");
                }

                if(!otp.isPresent() && otp.isEmpty()){
                    throw  new RuntimeException("Otp not found");
                }

                // check used
                if(otp.get().isVerify()){
                    throw new RuntimeException("otp already used");
                }
                otp.get().setVerify(true);
                otpRepository.save(otp.get());

                return  true;


    }
    @Scheduled(fixedRate = 60000)
    public void removeExpiredOtp(){
        otpRepository.deleteAllExpiredOtps(LocalDateTime.now());

        System.out.println("delete all expired otp");
    }


}
