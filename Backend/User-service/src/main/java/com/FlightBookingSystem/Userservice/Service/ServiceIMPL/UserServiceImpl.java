package com.FlightBookingSystem.Userservice.Service.ServiceIMPL;

import com.FlightBookingSystem.Userservice.Dto.LoginRequest;
import com.FlightBookingSystem.Userservice.Dto.UpdateUserRequest;
import com.FlightBookingSystem.Userservice.Dto.UserRequest;
import com.FlightBookingSystem.Userservice.Dto.UserResponse;
import com.FlightBookingSystem.Userservice.Entity.User;
import com.FlightBookingSystem.Userservice.Exception.InvalidCredentialsException;
import com.FlightBookingSystem.Userservice.Exception.UserAlreadyExistsException;
import com.FlightBookingSystem.Userservice.Exception.UserNotFoundException;
import com.FlightBookingSystem.Userservice.Mapper.UserMapper;
import com.FlightBookingSystem.Userservice.Repository.UserRepository;
import com.FlightBookingSystem.Userservice.Service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;


    @Override
    public UserResponse registerUser(UserRequest request){

        User user = UserMapper.toEntity(request);


        if(userRepository.existsByEmail(request.email())){
            throw new UserAlreadyExistsException(
                    "User already exists with email : "
                            + request.email());
        }


        User savedUser = userRepository.save(user);

        return UserMapper.toResponse(savedUser);

    }

    @Override
    public UserResponse loginUser(LoginRequest request) {

        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with email : "
                                        + request.email()));


        if (!request.password().equals(user.getPassword())) {
            throw new InvalidCredentialsException("Invalid Email or Password");
        }

        return UserMapper.toResponse(user);
    }



    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(UserMapper::toResponse)
                .toList();
    }

    @Override
    public UserResponse getUserById(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with id : " + id
                        ));

        return UserMapper.toResponse(user);
    }

    @Override
    public UserResponse getProfile(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with id : " + id));

        return UserMapper.toResponse(user);
    }

    @Override
    public UserResponse updateProfile(
            Long id,
            UpdateUserRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with id : " + id));

        user.setFirstname(request.firstname());
        user.setLastname(request.lastname());
        user.setPhone(request.phone());
        user.setAge(request.age());
        user.setGender(request.gender());

        User updatedUser = userRepository.save(user);

        return UserMapper.toResponse(updatedUser);
    }




}
