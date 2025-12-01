package com.apaliroom.service;

import com.apaliroom.entity.Room;
import com.apaliroom.entity.RoomImage;
import com.apaliroom.repository.RoomImageRepository;
import com.apaliroom.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.time.LocalDateTime;

@Service
public class RoomImageService {

    @Autowired
    private RoomImageRepository roomImageRepository;

    @Autowired
    private RoomRepository roomRepository;

    // Save file locally & return URL path
//    public String saveFile(MultipartFile file) {
//        try {
//            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
//            String uploadPath = "uploads/rooms/";
//
//            File folder = new File(uploadPath);
//            if (!folder.exists()) {
//                folder.mkdirs();
//            }
//
//            File destination = new File(uploadPath + fileName);
//            file.transferTo(destination);
//
//            // URL for frontend access
//            return "/uploads/rooms/" + fileName;
//
//        } catch (Exception e) {
//            throw new RuntimeException("File upload failed: " + e.getMessage());
//        }
//    }

    public String saveFile(MultipartFile file) {
        try {
            // Absolute path to your project folder
            String basePath = System.getProperty("user.dir");

            // Point to /uploads/rooms inside your project
            String uploadDir = basePath + File.separator + "uploads" + File.separator + "rooms";

            File dir = new File(uploadDir);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            File destination = new File(uploadDir + File.separator + fileName);

            file.transferTo(destination);

            // Return relative URL for frontend
            return "/uploads/rooms/" + fileName;

        } catch (Exception e) {
            throw new RuntimeException("File upload failed: " + e.getMessage());
        }
    }


    // Save only URL in database
    public RoomImage addRoomImage(Long roomId, String imageUrl) {

        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found!"));

        RoomImage roomImage = new RoomImage();
        roomImage.setRoom(room);
        roomImage.setImageUrl(imageUrl);
        roomImage.setUploadedAt(LocalDateTime.now());

        return roomImageRepository.save(roomImage);
    }
}
