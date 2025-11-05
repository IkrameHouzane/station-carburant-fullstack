package com.fstt.stationcarburant.repositories;

import com.fstt.stationcarburant.entities.PrixJournalier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Date;
import java.util.List;

@Repository
public interface PrixJournalierRepository extends JpaRepository<PrixJournalier, Long> {

    // Méthode personnalisée : trouver les prix d'une station à une date donnée
    List<PrixJournalier> findByStationIdAndDate(Long stationId, Date date);

    // Trouver tous les prix d'une station
    List<PrixJournalier> findByStationId(Long stationId);
}
