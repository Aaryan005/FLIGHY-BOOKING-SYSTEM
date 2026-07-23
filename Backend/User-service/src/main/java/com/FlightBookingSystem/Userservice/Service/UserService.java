package com.FlightBookingSystem.Userservice.Service;

import com.FlightBookingSystem.Userservice.Dto.LoginRequest;
import com.FlightBookingSystem.Userservice.Dto.UpdateUserRequest;
import com.FlightBookingSystem.Userservice.Dto.UserRequest;
import com.FlightBookingSystem.Userservice.Dto.UserResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface UserService {

    UserResponse registerUser(UserRequest request);

    UserResponse loginUser(LoginRequest request);


    List<UserResponse> getAllUsers();

    UserResponse getUserById(Long id);

    UserResponse getProfile(Long id);

    UserResponse updateProfile(
            Long id,
            UpdateUserRequest request);

    String uploadProfileImage(
            Long userId,
            MultipartFile file
    );

}
