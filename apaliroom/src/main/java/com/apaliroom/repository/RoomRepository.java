package com.apaliroom.repository;

import com.apaliroom.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {

    List<Room> findByOwner_UserId(Long ownerId);

    List<Room> findByCityIgnoreCase(String city);

    List<Room> findByPreferredGender(Room.PreferredGender preferredGender);

    List<Room> findByRoomType(Room.RoomType roomType);

    List<Room> findByAddressContainingIgnoreCase(String address);




}
