package com.lab10.servicio_web_restful.model.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "becario")
public class Becario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "becario_id")
    private Long id;

    @Column(name = "nombre_completo")
    private String nombreCompleto;

    @Column(name = "carrera")
    private String carrera;

    @Column(name = "universidad")
    private String universidad;

    @Column(name = "email")
    private String email;

    @Column(name = "pais")
    private String pais;

    @Column(name = "estado")
    private String estado;

    public Becario() {
    }

    public Becario(String nombreCompleto, String carrera, String universidad, String email, String pais, String estado) {
        this.nombreCompleto = nombreCompleto;
        this.carrera = carrera;
        this.universidad = universidad;
        this.email = email;
        this.pais = pais;
        this.estado = estado;
    }
}