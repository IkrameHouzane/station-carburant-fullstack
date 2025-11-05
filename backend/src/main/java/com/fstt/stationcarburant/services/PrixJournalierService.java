package com.fstt.stationcarburant.services;

import com.fstt.stationcarburant.entities.PrixJournalier;
import com.fstt.stationcarburant.repositories.PrixJournalierRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class PrixJournalierService {

    @Autowired
    private PrixJournalierRepository prixJournalierRepository;

    public List<PrixJournalier> getAllPrix() {
        return prixJournalierRepository.findAll();
    }

    public Optional<PrixJournalier> getPrixById(Long id) {
        return prixJournalierRepository.findById(id);
    }

    public PrixJournalier savePrix(PrixJournalier prixJournalier) {
        return prixJournalierRepository.save(prixJournalier);
    }

    public void deletePrix(Long id) {
        prixJournalierRepository.deleteById(id);
    }

    // Méthodes personnalisées
    public List<PrixJournalier> getPrixByStationAndDate(Long stationId, Date date) {
        return prixJournalierRepository.findByStationIdAndDate(stationId, date);
    }

    public List<PrixJournalier> getPrixByStation(Long stationId) {
        return prixJournalierRepository.findByStationId(stationId);
    }

    // Méthode pour mettre à jour un prix
    public PrixJournalier updatePrix(Long id, PrixJournalier nouveauPrix) {
        return prixJournalierRepository.findById(id)
                .map(prixExistant -> {
                    prixExistant.setPrix(nouveauPrix.getPrix());
                    prixExistant.setDate(nouveauPrix.getDate());
                    prixExistant.setStation(nouveauPrix.getStation());
                    prixExistant.setCarburant(nouveauPrix.getCarburant());
                    return prixJournalierRepository.save(prixExistant);
                })
                .orElseGet(() -> {
                    nouveauPrix.setId(id);
                    return prixJournalierRepository.save(nouveauPrix);
                });
    }
}
