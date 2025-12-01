package com.apaliroom.service;

import com.apaliroom.entity.Room;
import com.apaliroom.entity.User;
import com.apaliroom.repository.RoomRepository;
import com.apaliroom.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {

    private final RoomRepository roomRepository;
    private final UserRepository userRepository;

    @Autowired
    public RoomService(RoomRepository roomRepository, UserRepository userRepository) {
        this.roomRepository = roomRepository;
        this.userRepository = userRepository;
    }

    // Add a new room with owner
    public Room addRoom(Room room, Long ownerId) {
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));
        room.setOwner(owner);
        return roomRepository.save(room);
    }

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found"));
    }

    public List<Room> getRoomsByOwner(Long ownerId) {
        return roomRepository.findByOwner_UserId(ownerId);
    }

    public List<Room> getRoomsByType(String type) {
        Room.RoomType roomType = Room.RoomType.valueOf(type.toUpperCase());
        return roomRepository.findByRoomType(roomType);
    }

    public List<Room> searchRoomsByAddress(String address) {
        return roomRepository.findByAddressContainingIgnoreCase(address);
    }


    public void deleteRoom(Long id) {
        if (!roomRepository.existsById(id)) {
            throw new RuntimeException("Room not found with ID: " + id);
        }
        roomRepository.deleteById(id);
    }

    public List<Room> searchRoomsByCity(String city) {
        return roomRepository.findByCityIgnoreCase(city);
    }
}

