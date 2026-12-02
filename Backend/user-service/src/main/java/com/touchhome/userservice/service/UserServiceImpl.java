package com.touchhome.userservice.service;

import com.touchhome.userservice.dto.RequestEmail;
import com.touchhome.userservice.dto.UpdateUserDTO;
import com.touchhome.userservice.entity.User;
import com.touchhome.userservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.List;
import java.util.Optional;
import java.util.UUID;


@Service
public class UserServiceImpl implements UserService, UserDetailsService {

    @Autowired
    UserRepository userRepository;


    @Override
    public User addUser(User user) {
       return userRepository.save(user);
    }

    @Override
    public User findUserById(UUID userId) {
       return userRepository.findById(userId)
               .orElseThrow(()-> new RuntimeException("user not found"));

//       if(user.isPresent()){
//          return user.get();
//       }
//        throw new RuntimeException("user not found");
    }


    @Override
    public String updateUser(UpdateUserDTO userDto, UUID id) {
        Optional<User> existingUser = userRepository.findById(id);

        if(existingUser.isPresent()) {
            User dbUser = existingUser.get();
            if(userDto.getUsername()!= null && !userDto.getUsername().isEmpty()) {
                dbUser.setUsername(userDto.getUsername());
            }

            if (userDto.getAddress()!=null && !userDto.getAddress().isEmpty()) {
                dbUser.setAddress(userDto.getAddress());
            }

            if (userDto.getDateOfBirth()!=null && !userDto.getDateOfBirth().isEmpty()) {
                dbUser.setDateOfBirth(userDto.getDateOfBirth());
            }

            if (userDto.getGender()!=null && !userDto.getGender().isEmpty()) {
                dbUser.setGender(userDto.getGender());
            }

            if (userDto.getPhoneNumber()!=0 ) {
                dbUser.setPhoneNumber(userDto.getPhoneNumber());
            }

            userRepository.save(dbUser);
            return "user details updated successfully";
        } else {
            return "user not found";
        }
    }

    @Override
    public void deleteUser(UUID userId) {
        Optional<User> optionalUser = userRepository.findById(userId);
        optionalUser.ifPresent(user -> userRepository.delete(user));
    }

    @Override
    public List<User> listAllUser() {
        return userRepository.findAll();


    }

    @Override
    public RequestEmail findUserDetails(UUID userid) {
        RequestEmail requestEmail= new RequestEmail();
        requestEmail.setEmail(userRepository.findEmailByUserId(userid).get());
        requestEmail.setName(userRepository.findUserNameByUserId(userid).get());
        return requestEmail;

    }


    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        return new org.springframework.security.core.userdetails.User(
                user.getEmail(),
                user.getPassword(),
                List.of(new SimpleGrantedAuthority(user.getRole()))
        );
    }

}
