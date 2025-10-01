package com.example.walkingtracker.controller;

import com.example.walkingtracker.entity.Walk;
import com.example.walkingtracker.service.WalkService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/walks")
@CrossOrigin(origins = "*") // Para permitir requisições do frontend
public class WalkController {
    
    @Autowired
    private WalkService walkService;
    
    /**
     * Registra uma nova caminhada para um usuário
     * POST /api/walks/user/{userId}
     */
    @PostMapping("/user/{userId}")
    public ResponseEntity<?> registerWalk(@PathVariable Long userId, @Valid @RequestBody Walk walk) {
        try {
            Walk registeredWalk = walkService.registerWalk(userId, walk);
            return ResponseEntity.status(HttpStatus.CREATED).body(registeredWalk);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Busca caminhada por ID
     * GET /api/walks/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getWalkById(@PathVariable Long id) {
        return walkService.findById(id)
                .map(walk -> ResponseEntity.ok(walk))
                .orElse(ResponseEntity.notFound().build());
    }
    
    /**
     * Lista todas as caminhadas de um usuário
     * GET /api/walks/user/{userId}
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Walk>> getWalksByUserId(@PathVariable Long userId) {
        List<Walk> walks = walkService.findByUserId(userId);
        return ResponseEntity.ok(walks);
    }
    
    /**
     * Busca caminhadas de um usuário em um período específico
     * GET /api/walks/user/{userId}/period?startDate={startDate}&endDate={endDate}
     */
    @GetMapping("/user/{userId}/period")
    public ResponseEntity<List<Walk>> getWalksByUserIdAndPeriod(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        
        List<Walk> walks = walkService.findByUserIdAndDateRange(userId, startDate, endDate);
        return ResponseEntity.ok(walks);
    }
    
    /**
     * Busca caminhadas por distância mínima
     * GET /api/walks/user/{userId}/distance?minDistance={minDistance}
     */
    @GetMapping("/user/{userId}/distance")
    public ResponseEntity<List<Walk>> getWalksByMinDistance(
            @PathVariable Long userId,
            @RequestParam BigDecimal minDistance) {
        
        List<Walk> walks = walkService.findByUserIdAndMinDistance(userId, minDistance);
        return ResponseEntity.ok(walks);
    }
    
    /**
     * Atualiza dados de uma caminhada
     * PUT /api/walks/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateWalk(@PathVariable Long id, @Valid @RequestBody Walk walk) {
        try {
            Walk updatedWalk = walkService.updateWalk(id, walk);
            return ResponseEntity.ok(updatedWalk);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Remove uma caminhada
     * DELETE /api/walks/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteWalk(@PathVariable Long id) {
        try {
            walkService.deleteWalk(id);
            return ResponseEntity.ok()
                    .body(Map.of("message", "Caminhada removida com sucesso"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Obtém estatísticas gerais de um usuário
     * GET /api/walks/user/{userId}/stats
     */
    @GetMapping("/user/{userId}/stats")
    public ResponseEntity<?> getUserStats(@PathVariable Long userId) {
        try {
            Map<String, Object> stats = walkService.getUserStats(userId);
            return ResponseEntity.ok(stats);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Obtém estatísticas mensais de um usuário
     * GET /api/walks/user/{userId}/stats/monthly
     */
    @GetMapping("/user/{userId}/stats/monthly")
    public ResponseEntity<?> getMonthlyStats(@PathVariable Long userId) {
        try {
            List<Map<String, Object>> monthlyStats = walkService.getMonthlyStats(userId);
            return ResponseEntity.ok(monthlyStats);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }
}