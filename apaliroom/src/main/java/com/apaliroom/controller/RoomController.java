package com.apaliroom.controller;

import com.apaliroom.entity.Room;
import com.apaliroom.service.RoomImageService;
import com.apaliroom.service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestPart;

import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin("*")
public class RoomController {

    @Autowired
    private RoomService roomService;

    @Autowired
    private RoomImageService roomImageService;

    @PostMapping("/add/{ownerId}")
    public Room addRoom(@RequestBody Room room, @PathVariable Long ownerId) {
        return roomService.addRoom(room, ownerId);
    }


    // CREATE ROOM + IMAGES (NEW METHOD)
//    @PostMapping(value = "/add-with-images/{ownerId}", consumes = {"multipart/form-data"})
//    public Room addRoomWithImages(
//            @RequestPart("room") Room room,
//            @PathVariable Long ownerId,
//            @RequestPart("files") MultipartFile[] files
//    ) {
//        Room savedRoom = roomService.addRoom(room, ownerId);
//
//        for (MultipartFile file : files) {
//            String url = roomImageService.saveFile(file);
//            roomImageService.addRoomImage(savedRoom.getRoomId(), url);
//        }
//
//        return savedRoom;
//    }

    @PostMapping(
            value = "/add-with-images/{ownerId}",
            consumes = {"multipart/form-data"}
    )
    public Room addRoomWithImages(
            @RequestPart("room") String roomJson,
            @PathVariable Long ownerId,
            @RequestPart("files") MultipartFile[] files
    ) throws Exception {

        ObjectMapper mapper = new ObjectMapper();
        Room room = mapper.readValue(roomJson, Room.class);

        Room savedRoom = roomService.addRoom(room, ownerId);

        for (MultipartFile file : files) {
            String url = roomImageService.saveFile(file);
            roomImageService.addRoomImage(savedRoom.getRoomId(), url);
        }

        return savedRoom;
    }

    @GetMapping
    public List<Room> getAllRooms() {
        return roomService.getAllRooms();
    }

    @GetMapping("/{id}")
    public Room getRoomById(@PathVariable Long id) {
        return roomService.getRoomById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteRoom(@PathVariable Long id) {
        roomService.deleteRoom(id);
    }

    @GetMapping("/owner/{ownerId}")
    public List<Room> getRoomsByOwner(@PathVariable Long ownerId) {
        return roomService.getRoomsByOwner(ownerId);
    }

    @GetMapping("/city/{city}")
    public List<Room> searchRoomsByCity(@PathVariable String city) {
        return roomService.searchRoomsByCity(city);
    }

    @GetMapping("/type/{type}")
    public List<Room> getRoomsByType(@PathVariable String type) {
        return roomService.getRoomsByType(type);
    }

    @GetMapping("/address/{address}")
    public List<Room> searchRoomsByAddress(@PathVariable String address) {
        return roomService.searchRoomsByAddress(address);
    }
}
