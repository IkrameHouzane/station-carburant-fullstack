package com.fstt.stationcarburant.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonBackReference;
import java.util.Date;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PrixJournalier {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Temporal(TemporalType.DATE)
    private Date date;

    private Double prix;

    @ManyToOne
    @JoinColumn(name = "station_id")
    @JsonBackReference("station-prix")
    private Station station;

    @ManyToOne
    @JoinColumn(name = "carburant_id")
    @JsonBackReference("carburant-prix")
    private Carburant carburant;
}