package com.fstt.stationcarburant.repositories;

import com.fstt.stationcarburant.entities.Station;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StationRepository extends JpaRepository<Station, Long> {
    // Spring Data JPA génère automatiquement les méthodes CRUD
    // findAll(), findById(), save(), deleteById(), etc.
}