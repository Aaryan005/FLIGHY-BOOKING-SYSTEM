package com.FlightBookingSystem.Userservice.Mapper;


import com.FlightBookingSystem.Userservice.Dto.UserRequest;
import com.FlightBookingSystem.Userservice.Dto.UserResponse;
import com.FlightBookingSystem.Userservice.Entity.User;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
public class UserMapper {

    public static User toEntity(UserRequest request){
        User user = new User();
        user.setFirstname(request.firstname());
        user.setLastname(request.lastname());
        user.setEmail(request.email());
        user.setPassword(request.password());
        user.setPhone(request.phone());
        user.setAge(request.age());
        user.setGender(request.gender());

        return user;
    }


    public static UserResponse toResponse(User user){
        return new UserResponse(
                user.getId(),
                user.getFirstname(),
                user.getLastname(),
                user.getEmail(),
                user.getPhone(),
                user.getAge(),
                user.getGender(),
                user.getProfileImage()
        );
    }
}
