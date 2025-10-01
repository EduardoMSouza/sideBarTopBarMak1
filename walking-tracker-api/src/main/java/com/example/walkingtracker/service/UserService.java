package com.example.walkingtracker.service;

import com.example.walkingtracker.entity.User;
import com.example.walkingtracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    /**
     * Cria um novo usuário
     */
    public User createUser(User user) {
        // Verifica se já existe usuário com o mesmo email
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Já existe um usuário com este email: " + user.getEmail());
        }
        
        return userRepository.save(user);
    }
    
    /**
     * Busca usuário por ID
     */
    @Transactional(readOnly = true)
    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }
    
    /**
     * Busca usuário por email
     */
    @Transactional(readOnly = true)
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }
    
    /**
     * Lista todos os usuários
     */
    @Transactional(readOnly = true)
    public List<User> findAll() {
        return userRepository.findAll();
    }
    
    /**
     * Atualiza dados do usuário
     */
    public User updateUser(Long id, User updatedUser) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado com ID: " + id));
        
        // Verifica se o email está sendo alterado e se já existe outro usuário com o mesmo email
        if (!existingUser.getEmail().equals(updatedUser.getEmail()) && 
            userRepository.existsByEmail(updatedUser.getEmail())) {
            throw new RuntimeException("Já existe um usuário com este email: " + updatedUser.getEmail());
        }
        
        existingUser.setName(updatedUser.getName());
        existingUser.setEmail(updatedUser.getEmail());
        
        return userRepository.save(existingUser);
    }
    
    /**
     * Remove usuário por ID
     */
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("Usuário não encontrado com ID: " + id);
        }
        
        userRepository.deleteById(id);
    }
    
    /**
     * Verifica se usuário existe por ID
     */
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return userRepository.existsById(id);
    }
    
    /**
     * Busca usuário por nome (busca parcial, case insensitive)
     */
    @Transactional(readOnly = true)
    public Optional<User> findByName(String name) {
        return userRepository.findByNameContainingIgnoreCase(name);
    }
}