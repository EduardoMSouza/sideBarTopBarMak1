package com.example.walkingtracker.service;

import com.example.walkingtracker.entity.User;
import com.example.walkingtracker.entity.Walk;
import com.example.walkingtracker.repository.WalkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Transactional
public class WalkService {
    
    @Autowired
    private WalkRepository walkRepository;
    
    @Autowired
    private UserService userService;
    
    /**
     * Registra uma nova caminhada para um usuário
     */
    public Walk registerWalk(Long userId, Walk walk) {
        // Busca o usuário
        User user = userService.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado com ID: " + userId));
        
        // Associa o usuário à caminhada
        walk.setUser(user);
        
        // Calcula calorias estimadas se não foi informado
        if (walk.getCaloriesBurned() == null) {
            walk.setCaloriesBurned(calculateEstimatedCalories(walk.getDistance(), walk.getDuration()));
        }
        
        return walkRepository.save(walk);
    }
    
    /**
     * Busca caminhada por ID
     */
    @Transactional(readOnly = true)
    public Optional<Walk> findById(Long id) {
        return walkRepository.findById(id);
    }
    
    /**
     * Lista todas as caminhadas de um usuário
     */
    @Transactional(readOnly = true)
    public List<Walk> findByUserId(Long userId) {
        return walkRepository.findByUserIdOrderByStartTimeDesc(userId);
    }
    
    /**
     * Busca caminhadas de um usuário em um período específico
     */
    @Transactional(readOnly = true)
    public List<Walk> findByUserIdAndDateRange(Long userId, LocalDateTime startDate, LocalDateTime endDate) {
        return walkRepository.findByUserIdAndDateRange(userId, startDate, endDate);
    }
    
    /**
     * Atualiza dados de uma caminhada
     */
    public Walk updateWalk(Long id, Walk updatedWalk) {
        Walk existingWalk = walkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Caminhada não encontrada com ID: " + id));
        
        existingWalk.setDistance(updatedWalk.getDistance());
        existingWalk.setDuration(updatedWalk.getDuration());
        existingWalk.setStartTime(updatedWalk.getStartTime());
        existingWalk.setNotes(updatedWalk.getNotes());
        
        // Recalcula calorias se não foi informado
        if (updatedWalk.getCaloriesBurned() == null) {
            existingWalk.setCaloriesBurned(calculateEstimatedCalories(updatedWalk.getDistance(), updatedWalk.getDuration()));
        } else {
            existingWalk.setCaloriesBurned(updatedWalk.getCaloriesBurned());
        }
        
        return walkRepository.save(existingWalk);
    }
    
    /**
     * Remove uma caminhada
     */
    public void deleteWalk(Long id) {
        if (!walkRepository.existsById(id)) {
            throw new RuntimeException("Caminhada não encontrada com ID: " + id);
        }
        
        walkRepository.deleteById(id);
    }
    
    /**
     * Obtém estatísticas gerais de um usuário
     */
    @Transactional(readOnly = true)
    public Map<String, Object> getUserStats(Long userId) {
        // Verifica se o usuário existe
        if (!userService.existsById(userId)) {
            throw new RuntimeException("Usuário não encontrado com ID: " + userId);
        }
        
        Map<String, Object> stats = new HashMap<>();
        
        // Distância total
        BigDecimal totalDistance = walkRepository.getTotalDistanceByUserId(userId);
        stats.put("totalDistance", totalDistance);
        
        // Tempo total (em minutos)
        Long totalDuration = walkRepository.getTotalDurationByUserId(userId);
        stats.put("totalDurationMinutes", totalDuration);
        stats.put("totalDurationHours", totalDuration / 60.0);
        
        // Número total de caminhadas
        long totalWalks = walkRepository.countByUserId(userId);
        stats.put("totalWalks", totalWalks);
        
        // Médias
        if (totalWalks > 0) {
            stats.put("averageDistance", totalDistance.divide(BigDecimal.valueOf(totalWalks), 2, BigDecimal.ROUND_HALF_UP));
            stats.put("averageDuration", totalDuration / totalWalks);
        } else {
            stats.put("averageDistance", BigDecimal.ZERO);
            stats.put("averageDuration", 0L);
        }
        
        return stats;
    }
    
    /**
     * Busca caminhadas por distância mínima
     */
    @Transactional(readOnly = true)
    public List<Walk> findByUserIdAndMinDistance(Long userId, BigDecimal minDistance) {
        return walkRepository.findByUserIdAndDistanceGreaterThanEqual(userId, minDistance);
    }
    
    /**
     * Obtém estatísticas mensais de um usuário
     */
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getMonthlyStats(Long userId) {
        List<Object[]> results = walkRepository.getMonthlyStatsByUserId(userId);
        
        return results.stream()
                .map(result -> {
                    Map<String, Object> monthStats = new HashMap<>();
                    monthStats.put("year", result[0]);
                    monthStats.put("month", result[1]);
                    monthStats.put("totalWalks", result[2]);
                    monthStats.put("totalDistance", result[3]);
                    monthStats.put("totalDuration", result[4]);
                    return monthStats;
                })
                .toList();
    }
    
    /**
     * Calcula calorias estimadas baseado na distância e duração
     * Fórmula aproximada: 50 calorias por km + 3 calorias por minuto
     */
    private Integer calculateEstimatedCalories(BigDecimal distance, Integer duration) {
        if (distance == null || duration == null) {
            return 0;
        }
        
        double caloriesFromDistance = distance.doubleValue() * 50; // 50 cal/km
        double caloriesFromTime = duration * 3; // 3 cal/min
        
        return (int) Math.round(caloriesFromDistance + caloriesFromTime);
    }
}