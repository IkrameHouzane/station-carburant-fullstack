package com.fstt.stationcarburant.dto;

public class CarburantDTO {
    private Long id;
    private String type;
    private String description;

    // Constructeurs
    public CarburantDTO() {}

    public CarburantDTO(Long id, String type, String description) {
        this.id = id;
        this.type = type;
        this.description = description;
    }

    // Getters et Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}