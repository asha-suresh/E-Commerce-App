package com.touchhome.userservice.service;
import com.ecom.commons.events.UserRegisterEvent;
import com.touchhome.userservice.config.UserEventProducer;
import com.touchhome.userservice.dto.*;
import com.touchhome.userservice.entity.User;
import com.touchhome.userservice.repository.UserRepository;
import com.touchhome.userservice.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;



@Service
public class AuthServiceImpl implements AuthenticationService{

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

   @Autowired
   private OtpService otpService;

   @Autowired
    private UserEventProducer userEventProducer;



// Register user
    @Override
    public String registerUser(RegisterRequestDTO requestDTO) {
        if(userRepository.findByEmail(requestDTO.getEmail()).isPresent()){
            throw new RuntimeException("email already exist ");
        }

        User user = saveUser(requestDTO);

        UserRegisterEvent event = new UserRegisterEvent();
        event.setUserId(user.getUserId());
        event.setName(user.getUsername());
        event.setEmail(user.getEmail());
        userEventProducer.sendUserSuccessEvent(event);

        return " user added successfully";
    }

    private User saveUser(RegisterRequestDTO requestDTO) {
        User user = new User();
        user.setUsername(requestDTO.getUsername());
        user.setEmail(requestDTO.getEmail());
        user.setPassword(passwordEncoder.encode(requestDTO.getPassword()));
        user.setRole("ROLE_USER");
        return userRepository.save(user);
    }

    // Login User
    @Override
    public AuthResponseDTO login(LoginRequestDTO loginRequestDTO) {
        try {
            authenticationManager.authenticate(
                            new UsernamePasswordAuthenticationToken(
                                    loginRequestDTO.getEmail(),
                                    loginRequestDTO.getPassword())
                    );

            return new AuthResponseDTO(
                    jwtUtil.generateToken(loginRequestDTO.getEmail()),
                    loginRequestDTO.getEmail()
            );

        } catch (Exception e) {
            e.printStackTrace();
            throw e;
        }

    }

    @Override
    public void forgetPassword(String email) {
        User user= userRepository.findByEmail(email).orElseThrow(()->
               new RuntimeException("user not found"));

       otpService.generateOtp(email,user.getUsername());

    }


    @Override
    public String otpRequest(VerifyOtpRequestDTO otpRequestDTO) {
       User user= userRepository.findByEmail(otpRequestDTO.getEmail()).orElseThrow(()-> new RuntimeException("user not found"));

        otpService.generateOtp(otpRequestDTO.getEmail(),user.getUsername());
        return " new otp send to user";
    }

    @Override
    public void passwordReset(ResetPasswordDto resetPasswordDto) {
        User user = userRepository.findByEmail(resetPasswordDto.getEmail()).orElseThrow(()->
                new RuntimeException("user not found"));

        if(otpService.verifyOtp(resetPasswordDto.getEmail(),resetPasswordDto.getOtp())) {
            user.setPassword(passwordEncoder.encode(resetPasswordDto.getNewPassword()));
            userRepository.save(user);
        }
        else throw new RuntimeException("invalid otp");

    }
}
