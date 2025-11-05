package com.fstt.stationcarburant.services;

import com.fstt.stationcarburant.entities.Carburant;
import com.fstt.stationcarburant.repositories.CarburantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CarburantService {

    @Autowired
    private CarburantRepository carburantRepository;

    public List<Carburant> getAllCarburants() {
        return carburantRepository.findAll();
    }

    public Optional<Carburant> getCarburantById(Long id) {
        return carburantRepository.findById(id);
    }

    public Carburant saveCarburant(Carburant carburant) {
        return carburantRepository.save(carburant);
    }

    public void deleteCarburant(Long id) {
        carburantRepository.deleteById(id);
    }

    public boolean carburantExists(Long id) {
        return carburantRepository.existsById(id);
    }
}