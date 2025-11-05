package com.fstt.stationcarburant.repositories;

import com.fstt.stationcarburant.entities.Carburant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CarburantRepository extends JpaRepository<Carburant, Long> {
}
