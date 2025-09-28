package com.parcial2.apiEstudiantes.service;

import com.parcial2.apiEstudiantes.models.Carrera;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ICarreraRepository extends JpaRepository<Carrera, Integer> {
}
