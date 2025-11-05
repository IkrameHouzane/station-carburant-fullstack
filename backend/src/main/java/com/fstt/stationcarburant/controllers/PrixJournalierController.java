package com.fstt.stationcarburant.controllers;

import com.fstt.stationcarburant.dto.CarburantDTO;
import com.fstt.stationcarburant.dto.PrixJournalierDTO;
import com.fstt.stationcarburant.dto.StationDTO;
import com.fstt.stationcarburant.entities.PrixJournalier;
import com.fstt.stationcarburant.services.PrixJournalierService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/prix")
@CrossOrigin(origins = "http://localhost:4200")
public class PrixJournalierController {

    @Autowired
    private PrixJournalierService prixService;

    // GET : Tous les prix (avec DTO)
    @GetMapping
    public List<PrixJournalierDTO> getAllPrix() {
        return prixService.getAllPrix().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // GET : Prix par ID
    @GetMapping("/{id}")
    public ResponseEntity<PrixJournalier> getPrixById(@PathVariable Long id) {
        Optional<PrixJournalier> prix = prixService.getPrixById(id);
        return prix.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET : Prix d'une station spécifique
    @GetMapping("/station/{stationId}")
    public List<PrixJournalierDTO> getPrixByStation(@PathVariable Long stationId) {
        return prixService.getPrixByStation(stationId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // GET : Prix d'une station à une date spécifique
    @GetMapping("/station/{stationId}/date")
    public List<PrixJournalierDTO> getPrixByStationAndDate(
            @PathVariable Long stationId,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date date) {
        return prixService.getPrixByStationAndDate(stationId, date).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // POST : Créer un nouveau prix
    @PostMapping
    public PrixJournalier createPrix(@RequestBody PrixJournalier prixJournalier) {
        return prixService.savePrix(prixJournalier);
    }

    // PUT : Mettre à jour un prix
    @PutMapping("/{id}")
    public ResponseEntity<PrixJournalier> updatePrix(@PathVariable Long id, @RequestBody PrixJournalier prixDetails) {
        PrixJournalier updatedPrix = prixService.updatePrix(id, prixDetails);
        return ResponseEntity.ok(updatedPrix);
    }

    // DELETE : Supprimer un prix
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePrix(@PathVariable Long id) {
        prixService.deletePrix(id);
        return ResponseEntity.noContent().build();
    }

    // Méthode helper pour convertir en DTO
    private PrixJournalierDTO convertToDTO(PrixJournalier prix) {
        StationDTO stationDTO = null;
        if (prix.getStation() != null) {
            stationDTO = new StationDTO(
                    prix.getStation().getId(),
                    prix.getStation().getNom(),
                    prix.getStation().getAdresse(),
                    prix.getStation().getVille(),
                    prix.getStation().getTelephone()
            );
        }

        CarburantDTO carburantDTO = null;
        if (prix.getCarburant() != null) {
            carburantDTO = new CarburantDTO(
                    prix.getCarburant().getId(),
                    prix.getCarburant().getType(),
                    prix.getCarburant().getDescription()
            );
        }

        return new PrixJournalierDTO(
                prix.getId(),
                prix.getPrix(),
                prix.getDate(),
                stationDTO,
                carburantDTO
        );
    }
}

