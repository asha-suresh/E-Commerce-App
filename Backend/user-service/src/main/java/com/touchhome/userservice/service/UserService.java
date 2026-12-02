package com.touchhome.userservice.service;

import com.touchhome.userservice.dto.RequestEmail;
import com.touchhome.userservice.dto.UpdateUserDTO;
import com.touchhome.userservice.entity.User;

import java.util.List;
import java.util.UUID;


public interface UserService {
    User addUser(User user);
    User findUserById(UUID userId);
    String updateUser(UpdateUserDTO user, UUID userId);
    void deleteUser(UUID userId);
    List<User>listAllUser();
    RequestEmail findUserDetails(UUID userid);

}
