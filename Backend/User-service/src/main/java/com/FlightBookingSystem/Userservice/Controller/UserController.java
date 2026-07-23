package com.FlightBookingSystem.Userservice.Controller;

import com.FlightBookingSystem.Userservice.Dto.LoginRequest;
import com.FlightBookingSystem.Userservice.Dto.UpdateUserRequest;
import com.FlightBookingSystem.Userservice.Dto.UserRequest;
import com.FlightBookingSystem.Userservice.Dto.UserResponse;
import com.FlightBookingSystem.Userservice.Service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserResponse> registerUser(
            @Valid @RequestBody UserRequest request){
        return ResponseEntity.ok(userService.registerUser(request));

    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> loginUser(
            @Valid@RequestBody LoginRequest request
            ){
        return ResponseEntity.ok(userService.loginUser(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(
            @PathVariable Long id
    ){
        return ResponseEntity.ok(userService.getUserById(id));
    }


    @PutMapping("/profile/{id}")
    public ResponseEntity<UserResponse> updateProfile(
            @PathVariable Long id,
            @RequestBody UpdateUserRequest request) {

        return ResponseEntity.ok(
                userService.updateProfile(id, request));
    }
    @GetMapping("/profile/{id}")
    public ResponseEntity<UserResponse> getProfile(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                userService.getProfile(id)
        );
    }

    @PostMapping("/{userId}/profile-image")
    public ResponseEntity<String> uploadProfileImage(
            @PathVariable Long userId,
            @RequestParam("file") MultipartFile file
    ) {

        return ResponseEntity.ok(
                userService.uploadProfileImage(
                        userId,
                        file
                )
        );
    }
}
