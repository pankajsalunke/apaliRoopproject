package com.apaliroom.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "rooms")
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "room_id")
    private Long roomId;

    @OneToMany(mappedBy = "room", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private List<RoomImage> images;



    private String address;

    @Column(nullable = false)
    private Integer availableSlots;

    private String city;

    @Column(nullable = false)
    private Boolean coupleFriendly;

    private LocalDateTime createdAt;

    private String description;

    @Column(nullable = false)
    private Boolean furnished;

    @Column(nullable = false)
    private Boolean isActive;

    private String pincode;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private PreferredGender preferredGender;

    private BigDecimal rent;

    private String state;

    private String title;

    @Column(nullable = false)
    private Integer totalCapacity;

    private LocalDateTime updatedAt;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private RoomType roomType;

    // --------------------------------
    // Constructor
    // --------------------------------
    public Room() {}

    // --------------------------------
    // Auto Timestamp
    // --------------------------------
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    // --------------------------------
    // Getters & Setters
    // --------------------------------
    public Long getRoomId() { return roomId; }
    public void setRoomId(Long roomId) { this.roomId = roomId; }

    public List<RoomImage> getImages() { return images; }
    public void setImages(List<RoomImage> images) { this.images = images; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public Integer getAvailableSlots() { return availableSlots; }
    public void setAvailableSlots(Integer availableSlots) { this.availableSlots = availableSlots; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public Boolean getCoupleFriendly() { return coupleFriendly; }
    public void setCoupleFriendly(Boolean coupleFriendly) { this.coupleFriendly = coupleFriendly; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Boolean getFurnished() { return furnished; }
    public void setFurnished(Boolean furnished) { this.furnished = furnished; }

    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean active) { isActive = active; }

    public String getPincode() { return pincode; }
    public void setPincode(String pincode) { this.pincode = pincode; }

    public PreferredGender getPreferredGender() { return preferredGender; }
    public void setPreferredGender(PreferredGender preferredGender) { this.preferredGender = preferredGender; }

    public BigDecimal getRent() { return rent; }
    public void setRent(BigDecimal rent) { this.rent = rent; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Integer getTotalCapacity() { return totalCapacity; }
    public void setTotalCapacity(Integer totalCapacity) { this.totalCapacity = totalCapacity; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public User getOwner() { return owner; }
    public void setOwner(User owner) { this.owner = owner; }

    public RoomType getRoomType() { return roomType; }
    public void setRoomType(RoomType roomType) { this.roomType = roomType; }

    // --------------------------------
    // ENUMS (Inside Same File)
    // --------------------------------
    public enum PreferredGender {
        ANY,
        BOYS,
        GIRLS
    }

    public enum RoomType {
        FLAT,
        PG,
        HOSTEL,
        PRIVATE,
        SHARED,
        SINGLE,
        ONE_BHK,
        TWO_BHK,
        RK
    }
}
