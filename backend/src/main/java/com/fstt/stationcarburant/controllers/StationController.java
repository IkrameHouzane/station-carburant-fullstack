package com.fstt.stationcarburant.controllers;

import com.fstt.stationcarburant.entities.Station;
import com.fstt.stationcarburant.services.StationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/stations")
@CrossOrigin(origins = "http://localhost:4200") // Important pour Angular
public class StationController {

    @Autowired
    private StationService stationService;

    // GET : Récupérer toutes les stations
    @GetMapping
    public List<Station> getAllStations() {
        return stationService.getAllStations();
    }

    // GET : Récupérer une station par ID
    @GetMapping("/{id}")
    public ResponseEntity<Station> getStationById(@PathVariable Long id) {
        Optional<Station> station = stationService.getStationById(id);
        return station.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST : Créer une nouvelle station
    @PostMapping
    public Station createStation(@RequestBody Station station) {
        return stationService.saveStation(station);
    }

    // PUT : Mettre à jour une station existante
    @PutMapping("/{id}")
    public ResponseEntity<Station> updateStation(@PathVariable Long id, @RequestBody Station stationDetails) {
        if (!stationService.stationExists(id)) {
            return ResponseEntity.notFound().build();
        }
        stationDetails.setId(id);
        Station updatedStation = stationService.saveStation(stationDetails);
        return ResponseEntity.ok(updatedStation);
    }

    // DELETE : Supprimer une station
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStation(@PathVariable Long id) {
        if (!stationService.stationExists(id)) {
            return ResponseEntity.notFound().build();
        }
        stationService.deleteStation(id);
        return ResponseEntity.noContent().build();
    }
}
