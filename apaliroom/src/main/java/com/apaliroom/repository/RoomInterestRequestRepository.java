package com.apaliroom.repository;

import com.apaliroom.entity.RoomInterestRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RoomInterestRequestRepository extends JpaRepository<RoomInterestRequest, Long> {

    // find all requests for a given owner (to show owner’s received requests)
    List<RoomInterestRequest> findByOwnerUserId(Long ownerId);

    // find all requests made by a specific seeker
    List<RoomInterestRequest> findBySeekerUserId(Long seekerId);

    // check if user already sent request for a room
    Optional<RoomInterestRequest> findByRoomRoomIdAndSeekerUserId(Long roomId, Long seekerId);
}
