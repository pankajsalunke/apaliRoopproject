package com.apaliroom.controller;

import com.apaliroom.entity.RoomImage;
import com.apaliroom.service.RoomImageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/rooms")
public class RoomImageController {

    @Autowired
    private RoomImageService roomImageService;

    @PostMapping("/{roomId}/upload-images")
    public List<RoomImage> uploadRoomImages(
            @PathVariable Long roomId,
            @RequestParam("files") MultipartFile[] files
    ) {
        List<RoomImage> uploadedImages = new ArrayList<>();

        for (MultipartFile file : files) {
            String url = roomImageService.saveFile(file);
            RoomImage savedImage = roomImageService.addRoomImage(roomId, url);
            uploadedImages.add(savedImage);
        }

        return uploadedImages;
    }
}
