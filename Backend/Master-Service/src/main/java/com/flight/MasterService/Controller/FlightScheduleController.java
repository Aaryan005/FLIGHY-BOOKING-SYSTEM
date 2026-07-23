package com.flight.MasterService.Controller;

import com.flight.MasterService.DTO.FlightScheduleRequest;
import com.flight.MasterService.DTO.FlightScheduleResponse;
import com.flight.MasterService.Service.FlightScheduleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/schedules")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class FlightScheduleController {

    private final FlightScheduleService scheduleService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FlightScheduleResponse createSchedule(
            @RequestBody FlightScheduleRequest request) {

        return scheduleService.createSchedule(
                request);
    }

    @GetMapping
    public List<FlightScheduleResponse>
    getAllSchedules() {

        return scheduleService.getAllSchedules();
    }

    @GetMapping("/{id}")
    public FlightScheduleResponse getScheduleById(
            @PathVariable Long id) {

        return scheduleService.getScheduleById(id);
    }

    @PutMapping("/{id}")
    public FlightScheduleResponse updateSchedule(
            @PathVariable Long id,
            @RequestBody FlightScheduleRequest request) {

        return scheduleService.updateSchedule(
                id,
                request);
    }

    @DeleteMapping("/{id}")
    public String deleteSchedule(
            @PathVariable Long id) {

        scheduleService.deleteSchedule(id);

        return "Schedule deactivated successfully";
    }
}