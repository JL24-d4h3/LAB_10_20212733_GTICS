package com.lab10.servicio_web_restful.repository;

import com.lab10.servicio_web_restful.model.entity.Becario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BecarioRepository extends JpaRepository<Becario, Long> {

}
