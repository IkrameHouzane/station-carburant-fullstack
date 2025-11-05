package com.fstt.stationcarburant.services;

import com.fstt.stationcarburant.entities.Station;
import com.fstt.stationcarburant.repositories.StationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StationService {

    @Autowired
    private StationRepository stationRepository;

    // Récupérer toutes les stations
    public List<Station> getAllStations() {
        return stationRepository.findAll();
    }

    // Récupérer une station par son ID
    public Optional<Station> getStationById(Long id) {
        return stationRepository.findById(id);
    }

    // Créer ou mettre à jour une station
    public Station saveStation(Station station) {
        return stationRepository.save(station);
    }

    // Supprimer une station
    public void deleteStation(Long id) {
        stationRepository.deleteById(id);
    }

    // Vérifier si une station existe
    public boolean stationExists(Long id) {
        return stationRepository.existsById(id);
    }
}