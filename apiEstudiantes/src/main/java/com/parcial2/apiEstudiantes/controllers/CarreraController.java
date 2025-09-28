package com.parcial2.apiEstudiantes.controllers;

import com.parcial2.apiEstudiantes.models.Carrera;
import com.parcial2.apiEstudiantes.service.ICarreraRepository;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/carreras")
@NoArgsConstructor
@CrossOrigin(origins = "*")
public class CarreraController {

    @Autowired
    private ICarreraRepository carreraRepository;

    @GetMapping
    public List<Carrera> listar() {
        return carreraRepository.findAll();
    }

    @GetMapping("/{id}")
    public Carrera buscarPorId(@PathVariable int id) {
        return carreraRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Carrera guardar(@RequestBody Carrera carrera) {
        return carreraRepository.save(carrera);
    }

    @PutMapping
    public Carrera actualizar(@RequestBody Carrera carrera) {
        return carreraRepository.save(carrera);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable int id) {
        carreraRepository.deleteById(id);
    }
}

