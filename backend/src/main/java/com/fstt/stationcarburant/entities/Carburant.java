package com.fstt.stationcarburant.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Carburant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type;  // Essence, Diesel, GPL
    private String description;

    @OneToMany(mappedBy = "carburant", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference("carburant-prix")
    private List<PrixJournalier> prixJournaliers;
}