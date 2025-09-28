package com.parcial2.apiEstudiantes.models;

import jakarta.persistence.*;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "estudiantes")
@Getter
@Setter
public class Estudiante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idEstudiante;

    @Column(unique = true, nullable = false)
    private int carne;

    private String nombre;
    private String apellido;
    private String correo;

    @ManyToOne
    @JoinColumn(name = "idCarrera", referencedColumnName = "idCarrera")
    private Carrera carrera;

    @ManyToOne
    @JoinColumn(name = "idFacultad", referencedColumnName = "idFacultad")
    private Facultad facultad;


}
