package com.touchhome.userservice.service;

import com.touchhome.userservice.dto.*;

public interface AuthenticationService {
    String registerUser(RegisterRequestDTO requestDTO);
    AuthResponseDTO login(LoginRequestDTO loginRequestDTO);
    void forgetPassword(String email);
    String otpRequest(VerifyOtpRequestDTO otpRequestDTO);
    void passwordReset(ResetPasswordDto resetPasswordDto);

}
