package com.fstt.stationcarburant.controllers;

import com.fstt.stationcarburant.entities.Carburant;
import com.fstt.stationcarburant.services.CarburantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/carburants")
@CrossOrigin(origins = "http://localhost:4200")
public class CarburantController {

    @Autowired
    private CarburantService carburantService;

    @GetMapping
    public List<Carburant> getAllCarburants() {
        return carburantService.getAllCarburants();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Carburant> getCarburantById(@PathVariable Long id) {
        Optional<Carburant> carburant = carburantService.getCarburantById(id);
        return carburant.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Carburant createCarburant(@RequestBody Carburant carburant) {
        return carburantService.saveCarburant(carburant);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Carburant> updateCarburant(@PathVariable Long id, @RequestBody Carburant carburantDetails) {
        if (!carburantService.carburantExists(id)) {
            return ResponseEntity.notFound().build();
        }
        carburantDetails.setId(id);
        Carburant updatedCarburant = carburantService.saveCarburant(carburantDetails);
        return ResponseEntity.ok(updatedCarburant);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCarburant(@PathVariable Long id) {
        if (!carburantService.carburantExists(id)) {
            return ResponseEntity.notFound().build();
        }
        carburantService.deleteCarburant(id);
        return ResponseEntity.noContent().build();
    }
}
