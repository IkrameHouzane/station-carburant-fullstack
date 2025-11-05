package com.fstt.stationcarburant.dto;

import java.util.Date;

public class PrixJournalierDTO {
    private Long id;
    private Double prix;
    private Date date;
    private StationDTO station;
    private CarburantDTO carburant;

    // Constructeurs
    public PrixJournalierDTO() {}

    public PrixJournalierDTO(Long id, Double prix, Date date, StationDTO station, CarburantDTO carburant) {
        this.id = id;
        this.prix = prix;
        this.date = date;
        this.station = station;
        this.carburant = carburant;
    }

    // Getters et Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getPrix() {
        return prix;
    }

    public void setPrix(Double prix) {
        this.prix = prix;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public StationDTO getStation() {
        return station;
    }

    public void setStation(StationDTO station) {
        this.station = station;
    }

    public CarburantDTO getCarburant() {
        return carburant;
    }

    public void setCarburant(CarburantDTO carburant) {
        this.carburant = carburant;
    }
}
