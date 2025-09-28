package com.parcial2.apiEstudiantes.service;

import com.parcial2.apiEstudiantes.models.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IEstudianteRepository extends JpaRepository<Estudiante, Integer> {
}

