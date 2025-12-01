package com.apaliroom.service;

import com.apaliroom.dto.InterestRequestDTO;
import com.apaliroom.dto.RoomInterestRequestResponseDTO;
import com.apaliroom.entity.Room;
import com.apaliroom.entity.RoomInterestRequest;
import com.apaliroom.entity.User;
import com.apaliroom.repository.RoomInterestRequestRepository;
import com.apaliroom.repository.RoomRepository;
import com.apaliroom.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RoomInterestRequestService {

    @Autowired
    private RoomInterestRequestRepository requestRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private UserRepository userRepository;

    // ============================================================
    // CREATE REQUEST (With Validation)
    // ============================================================
    public RoomInterestRequestResponseDTO createRequest(InterestRequestDTO dto) {

        Room room = roomRepository.findById(dto.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found"));

        User seeker = userRepository.findById(dto.getSeekerId())
                .orElseThrow(() -> new RuntimeException("Seeker not found"));

        User owner = userRepository.findById(dto.getOwnerId())
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        // ============================================================
        // RULE 1: Owner cannot send request to their own room
        // ============================================================
        if (dto.getOwnerId().equals(dto.getSeekerId())) {
            throw new RuntimeException("You cannot send a request to your own room.");
        }

        // ============================================================
        // RULE 2: Seeker cannot send multiple requests for the same room
        // ============================================================
        boolean alreadyRequested =
                requestRepository.findByRoomRoomIdAndSeekerUserId(dto.getRoomId(), dto.getSeekerId()).isPresent();

        if (alreadyRequested) {
            throw new RuntimeException("You have already sent a request for this room.");
        }

        // Create new request
        RoomInterestRequest request = new RoomInterestRequest();
        request.setRoom(room);
        request.setSeeker(seeker);
        request.setOwner(owner);
        request.setMessage(dto.getMessage());

        RoomInterestRequest saved = requestRepository.save(request);

        return convertToResponse(saved);
    }


    // ============================================================
    // Convert Entity → DTO
    // ============================================================
    private RoomInterestRequestResponseDTO convertToResponse(RoomInterestRequest req) {

        RoomInterestRequestResponseDTO dto = new RoomInterestRequestResponseDTO();

        dto.setId(req.getRequestId());

        dto.setRoomId(req.getRoom().getRoomId());
        dto.setRoomTitle(req.getRoom().getTitle());

        dto.setSeekerId(req.getSeeker().getUserId());
        dto.setSeekerName(req.getSeeker().getFullName());
        dto.setSeekerEmail(req.getSeeker().getEmail());
        dto.setSeekerPhone(req.getSeeker().getPhone());

        dto.setOwnerId(req.getOwner().getUserId());

        dto.setMessage(req.getMessage());
        dto.setStatus(req.getStatus().name());
        dto.setCreatedAt(req.getCreatedAt().toString());
        dto.setUpdatedAt(req.getUpdatedAt().toString());

        return dto;
    }


    // ============================================================
    // GET ALL REQUESTS
    // ============================================================
    public List<RoomInterestRequestResponseDTO> getAllRequests() {
        return requestRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // OWNER requests
    public List<RoomInterestRequestResponseDTO> getRequestsForOwner(Long ownerId) {
        return requestRepository.findByOwnerUserId(ownerId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // SEEKER requests
    public List<RoomInterestRequestResponseDTO> getRequestsBySeeker(Long seekerId) {
        return requestRepository.findBySeekerUserId(seekerId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // UPDATE STATUS
    public void updateRequestStatus(Long requestId, String status) {
        RoomInterestRequest req = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        req.setStatus(RoomInterestRequest.Status.valueOf(status.toUpperCase()));
        requestRepository.save(req);
    }

    // DELETE REQUSET
    public void deleteRequest(Long requestId) {
        RoomInterestRequest req = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        requestRepository.delete(req);
    }
}

