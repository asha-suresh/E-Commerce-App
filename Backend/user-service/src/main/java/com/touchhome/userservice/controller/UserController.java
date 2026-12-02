package com.touchhome.userservice.controller;

import com.touchhome.userservice.dto.RequestEmail;
import com.touchhome.userservice.dto.UpdateUserDTO;
import com.touchhome.userservice.entity.User;
import com.touchhome.userservice.service.UserServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserServiceImpl userService;

    @PostMapping("/add")
    public ResponseEntity<User> addUser(@RequestBody User user){
        User userResponse =userService.addUser(user);
      return new ResponseEntity<>(userResponse, HttpStatus.valueOf(200));
    }
    @GetMapping("/search/{id}")
    public ResponseEntity<User> findUserById(@PathVariable UUID userId){
        User userResponse =userService.findUserById(userId);
        return new ResponseEntity<>(userResponse,HttpStatus.valueOf(200));
    }
    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateUser(@RequestBody UpdateUserDTO user,@PathVariable UUID userId){
        String responsebody= userService.updateUser(user,userId);
        return new ResponseEntity<>(responsebody,HttpStatus.valueOf(200));
    }
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable UUID userId){
           userService.deleteUser(userId);
        return new ResponseEntity<>(HttpStatus.valueOf(200));
    }
    @GetMapping("/list")
    public List<User> listAllUser(){
        return userService.listAllUser();
    }
    @GetMapping("/email/request")
    public RequestEmail findEmailByUserId(UUID userid){
        return userService.findUserDetails(userid);
    }
}
