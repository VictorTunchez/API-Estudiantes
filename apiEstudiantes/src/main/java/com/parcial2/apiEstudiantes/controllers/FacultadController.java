package com.parcial2.apiEstudiantes.controllers;

import com.parcial2.apiEstudiantes.models.Facultad;
import com.parcial2.apiEstudiantes.service.IFacultadRepository;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/facultades")
@NoArgsConstructor
@CrossOrigin(origins = "*")
public class FacultadController {

    @Autowired
    private IFacultadRepository facultadRepository;

    @GetMapping
    public List<Facultad> listar() {
        return facultadRepository.findAll();
    }

    @GetMapping("/{id}")
    public Facultad buscarPorId(@PathVariable int id) {
        return facultadRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Facultad guardar(@RequestBody Facultad facultad) {
        return facultadRepository.save(facultad);
    }

    @PutMapping
    public Facultad actualizar(@RequestBody Facultad facultad) {
        return facultadRepository.save(facultad);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable int id) {
        facultadRepository.deleteById(id);
    }
}

