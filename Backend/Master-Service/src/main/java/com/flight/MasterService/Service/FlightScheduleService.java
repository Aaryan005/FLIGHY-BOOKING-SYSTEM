package com.flight.MasterService.Service;

import com.flight.MasterService.DTO.FlightScheduleRequest;
import com.flight.MasterService.DTO.FlightScheduleResponse;

import java.util.List;

public interface FlightScheduleService {

    FlightScheduleResponse createSchedule(
            FlightScheduleRequest request);

    List<FlightScheduleResponse> getAllSchedules();

    FlightScheduleResponse getScheduleById(
            Long scheduleId);

    FlightScheduleResponse updateSchedule(
            Long scheduleId,
            FlightScheduleRequest request);

    void deleteSchedule(Long scheduleId);
}