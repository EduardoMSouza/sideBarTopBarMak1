package com.example.walkingtracker.repository;

import com.example.walkingtracker.entity.Walk;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface WalkRepository extends JpaRepository<Walk, Long> {
    
    /**
     * Busca todas as caminhadas de um usuário específico
     */
    List<Walk> findByUserIdOrderByStartTimeDesc(Long userId);
    
    /**
     * Busca caminhadas de um usuário em um período específico
     */
    @Query("SELECT w FROM Walk w WHERE w.user.id = :userId AND w.startTime BETWEEN :startDate AND :endDate ORDER BY w.startTime DESC")
    List<Walk> findByUserIdAndDateRange(@Param("userId") Long userId, 
                                       @Param("startDate") LocalDateTime startDate, 
                                       @Param("endDate") LocalDateTime endDate);
    
    /**
     * Calcula a distância total percorrida por um usuário
     */
    @Query("SELECT COALESCE(SUM(w.distance), 0) FROM Walk w WHERE w.user.id = :userId")
    BigDecimal getTotalDistanceByUserId(@Param("userId") Long userId);
    
    /**
     * Calcula o tempo total de caminhada de um usuário (em minutos)
     */
    @Query("SELECT COALESCE(SUM(w.duration), 0) FROM Walk w WHERE w.user.id = :userId")
    Long getTotalDurationByUserId(@Param("userId") Long userId);
    
    /**
     * Conta o número total de caminhadas de um usuário
     */
    long countByUserId(Long userId);
    
    /**
     * Busca as últimas N caminhadas de um usuário
     */
    @Query("SELECT w FROM Walk w WHERE w.user.id = :userId ORDER BY w.startTime DESC")
    List<Walk> findTopNByUserIdOrderByStartTimeDesc(@Param("userId") Long userId);
    
    /**
     * Busca caminhadas por distância mínima
     */
    @Query("SELECT w FROM Walk w WHERE w.user.id = :userId AND w.distance >= :minDistance ORDER BY w.startTime DESC")
    List<Walk> findByUserIdAndDistanceGreaterThanEqual(@Param("userId") Long userId, 
                                                      @Param("minDistance") BigDecimal minDistance);
    
    /**
     * Busca estatísticas mensais de um usuário
     */
    @Query("SELECT YEAR(w.startTime) as year, MONTH(w.startTime) as month, " +
           "COUNT(w) as totalWalks, SUM(w.distance) as totalDistance, SUM(w.duration) as totalDuration " +
           "FROM Walk w WHERE w.user.id = :userId " +
           "GROUP BY YEAR(w.startTime), MONTH(w.startTime) " +
           "ORDER BY YEAR(w.startTime) DESC, MONTH(w.startTime) DESC")
    List<Object[]> getMonthlyStatsByUserId(@Param("userId") Long userId);
}