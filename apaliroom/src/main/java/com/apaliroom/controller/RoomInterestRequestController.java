package com.apaliroom.controller;

import com.apaliroom.dto.InterestRequestDTO;
import com.apaliroom.dto.RoomInterestRequestResponseDTO;
import com.apaliroom.service.RoomInterestRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class RoomInterestRequestController {

    @Autowired
    private RoomInterestRequestService requestService;

    // Create request using DTO
    @PostMapping
    public RoomInterestRequestResponseDTO createRequest(@RequestBody InterestRequestDTO dto) {
        return requestService.createRequest(dto);
    }

    @GetMapping
    public List<RoomInterestRequestResponseDTO> getAllRequests() {
        return requestService.getAllRequests();
    }

    @GetMapping("/owner/{ownerId}")
    public List<RoomInterestRequestResponseDTO> getRequestsForOwner(@PathVariable Long ownerId) {
        return requestService.getRequestsForOwner(ownerId);
    }
    
    @GetMapping("/seeker/{seekerId}")
    public List<RoomInterestRequestResponseDTO> getRequestsBySeeker(@PathVariable Long seekerId) {
        return requestService.getRequestsBySeeker(seekerId);
    }

    @PutMapping("/{requestId}/status")
    public void updateStatus(@PathVariable Long requestId, @RequestParam String status) {
        requestService.updateRequestStatus(requestId, status);
    }

    @DeleteMapping("/{requestId}")
    public String deleteRequest(@PathVariable Long requestId) {
        requestService.deleteRequest(requestId);
        return "Request deleted successfully";
    }

}
