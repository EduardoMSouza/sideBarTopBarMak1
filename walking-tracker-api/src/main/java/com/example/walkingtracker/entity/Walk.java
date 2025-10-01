package com.example.walkingtracker.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "walks")
public class Walk {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotNull(message = "Usuário é obrigatório")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @NotNull(message = "Distância é obrigatória")
    @DecimalMin(value = "0.01", message = "Distância deve ser maior que 0")
    @Column(nullable = false, precision = 8, scale = 2)
    private BigDecimal distance; // em quilômetros
    
    @NotNull(message = "Duração é obrigatória")
    @Positive(message = "Duração deve ser positiva")
    @Column(nullable = false)
    private Integer duration; // em minutos
    
    @Column(name = "start_time", nullable = false)
    private LocalDateTime startTime;
    
    @Column(name = "end_time")
    private LocalDateTime endTime;
    
    @Column(length = 500)
    private String notes; // observações opcionais
    
    @Column(name = "calories_burned")
    private Integer caloriesBurned;
    
    @Column(name = "average_speed", precision = 5, scale = 2)
    private BigDecimal averageSpeed; // km/h
    
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Construtores
    public Walk() {
        this.createdAt = LocalDateTime.now();
        this.startTime = LocalDateTime.now();
    }
    
    public Walk(User user, BigDecimal distance, Integer duration) {
        this();
        this.user = user;
        this.distance = distance;
        this.duration = duration;
        calculateAverageSpeed();
    }
    
    // Métodos de callback JPA
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
        calculateAverageSpeed();
    }
    
    @PrePersist
    public void prePersist() {
        calculateAverageSpeed();
        if (endTime == null && startTime != null && duration != null) {
            endTime = startTime.plusMinutes(duration);
        }
    }
    
    // Método para calcular velocidade média
    private void calculateAverageSpeed() {
        if (distance != null && duration != null && duration > 0) {
            // Velocidade = distância (km) / tempo (horas)
            BigDecimal durationInHours = BigDecimal.valueOf(duration).divide(BigDecimal.valueOf(60), 2, BigDecimal.ROUND_HALF_UP);
            this.averageSpeed = distance.divide(durationInHours, 2, BigDecimal.ROUND_HALF_UP);
        }
    }
    
    // Getters e Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public BigDecimal getDistance() {
        return distance;
    }
    
    public void setDistance(BigDecimal distance) {
        this.distance = distance;
        calculateAverageSpeed();
    }
    
    public Integer getDuration() {
        return duration;
    }
    
    public void setDuration(Integer duration) {
        this.duration = duration;
        calculateAverageSpeed();
        if (startTime != null) {
            this.endTime = startTime.plusMinutes(duration);
        }
    }
    
    public LocalDateTime getStartTime() {
        return startTime;
    }
    
    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
        if (duration != null) {
            this.endTime = startTime.plusMinutes(duration);
        }
    }
    
    public LocalDateTime getEndTime() {
        return endTime;
    }
    
    public void setEndTime(LocalDateTime endTime) {
        this.endTime = endTime;
    }
    
    public String getNotes() {
        return notes;
    }
    
    public void setNotes(String notes) {
        this.notes = notes;
    }
    
    public Integer getCaloriesBurned() {
        return caloriesBurned;
    }
    
    public void setCaloriesBurned(Integer caloriesBurned) {
        this.caloriesBurned = caloriesBurned;
    }
    
    public BigDecimal getAverageSpeed() {
        return averageSpeed;
    }
    
    public void setAverageSpeed(BigDecimal averageSpeed) {
        this.averageSpeed = averageSpeed;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    @Override
    public String toString() {
        return "Walk{" +
                "id=" + id +
                ", distance=" + distance +
                ", duration=" + duration +
                ", startTime=" + startTime +
                ", averageSpeed=" + averageSpeed +
                '}';
    }
}