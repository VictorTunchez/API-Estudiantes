package com.parcial2.apiEstudiantes.service;

import com.parcial2.apiEstudiantes.models.Facultad;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IFacultadRepository extends JpaRepository<Facultad, Integer> {
}
