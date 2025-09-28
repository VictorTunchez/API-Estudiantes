package com.parcial2.apiEstudiantes.service;

import com.parcial2.apiEstudiantes.models.Estudiante;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@NoArgsConstructor
public class EstudianteService {

    @Autowired
    private IEstudianteRepository estudianteRepository;

    public List<Estudiante> listar() {
        return estudianteRepository.findAll();
    }

    public Optional<Estudiante> buscarPorId(int id) {
        return estudianteRepository.findById(id);
    }

    public Estudiante guardar(Estudiante estudiante) {
        return estudianteRepository.save(estudiante);
    }

    public void eliminar(int id) {
        estudianteRepository.deleteById(id);
    }
}
