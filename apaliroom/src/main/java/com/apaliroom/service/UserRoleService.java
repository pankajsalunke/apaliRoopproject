package com.apaliroom.service;

import com.apaliroom.entity.UserRole;
import com.apaliroom.repository.UserRoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserRoleService {

    private final UserRoleRepository userRoleRepository;

    @Autowired
    public UserRoleService(UserRoleRepository userRoleRepository) {
        this.userRoleRepository = userRoleRepository;
    }

    public List<UserRole> getAllRoles() {
        return userRoleRepository.findAll();
    }

    public UserRole getRoleByName(String name) {
        return userRoleRepository.findByRoleName(name);
    }

    public UserRole addRole(UserRole role) {
        return userRoleRepository.save(role);
    }
}
