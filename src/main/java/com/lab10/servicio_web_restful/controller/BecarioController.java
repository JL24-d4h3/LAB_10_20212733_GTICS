package com.lab10.servicio_web_restful.controller;

import com.lab10.servicio_web_restful.model.entity.Becario;
import com.lab10.servicio_web_restful.repository.BecarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.Optional;

@RestController
@RequestMapping("/api/becarios")
@CrossOrigin(origins = "*")
public class BecarioController {

    private final BecarioRepository becarioRepository;
    private final String API_KEY_SECRET;

    public BecarioController(BecarioRepository becarioRepository,
                             @Value("${app.api.key}") String apiKey) {

        this.becarioRepository = becarioRepository;
        this.API_KEY_SECRET = apiKey;
    }

    private boolean esApiKeyValida(String apiKey) {

        return !API_KEY_SECRET.equals(apiKey);
    }

    private boolean esBecarioValido(Becario becario) {
        return becario.getNombreCompleto() == null || becario.getNombreCompleto().trim().isEmpty()
                || becario.getEmail() == null || becario.getEmail().trim().isEmpty();
    }

    @GetMapping
    public ResponseEntity<?> listarBecarios(@RequestHeader("X-API-KEY") String apiKey) {
        if (esApiKeyValida(apiKey)) {
            return new ResponseEntity<>("API Key inválida o no proporcionada", HttpStatus.UNAUTHORIZED);
        }
        List<Becario> becarios = becarioRepository.findAll();
        return ResponseEntity.ok(becarios);
    }

    @PostMapping
    public ResponseEntity<?> crearBecario(@RequestBody Becario becario,
                                          @RequestHeader("X-API-KEY") String apiKey) {
        if (esApiKeyValida(apiKey)) {
            return new ResponseEntity<>("API Key inválida o no proporcionada", HttpStatus.UNAUTHORIZED);
        }

        if (esBecarioValido(becario)) {
            return new ResponseEntity<>("Datos incompletos. Nombre y email son requeridos.", HttpStatus.BAD_REQUEST);
        }

        Becario becarioGuardado = becarioRepository.save(becario);
        return new ResponseEntity<>(becarioGuardado, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarBecario(@PathVariable Long id,
                                               @RequestBody Becario becarioDetalles,
                                               @RequestHeader("X-API-KEY") String apiKey) {
        if (esApiKeyValida(apiKey)) {
            return new ResponseEntity<>("API Key inválida o no proporcionada", HttpStatus.UNAUTHORIZED);
        }

        if (esBecarioValido(becarioDetalles)) {
            return new ResponseEntity<>("Datos incompletos. Nombre y email son requeridos.", HttpStatus.BAD_REQUEST);
        }

        Optional<Becario> becarioOpt = becarioRepository.findById(id);

        if (becarioOpt.isPresent()) {
            Becario becario = becarioOpt.get();
            becario.setNombreCompleto(becarioDetalles.getNombreCompleto());
            becario.setCarrera(becarioDetalles.getCarrera());
            becario.setUniversidad(becarioDetalles.getUniversidad());
            becario.setEmail(becarioDetalles.getEmail());
            becario.setPais(becarioDetalles.getPais());
            becario.setEstado(becarioDetalles.getEstado());

            Becario becarioActualizado = becarioRepository.save(becario);
            return ResponseEntity.ok(becarioActualizado);
        } else {
            return new ResponseEntity<>("Becario no encontrado con ID: " + id, HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarBecario(@PathVariable Long id,
                                             @RequestHeader("X-API-KEY") String apiKey) {
        if (esApiKeyValida(apiKey)) {
            return new ResponseEntity<>("API Key inválida o no proporcionada", HttpStatus.UNAUTHORIZED);
        }

        if (becarioRepository.existsById(id)) {
            becarioRepository.deleteById(id);

            Map<String, String> respuesta = new HashMap<>();
            respuesta.put("mensaje", "Becario eliminado con éxito (ID: " + id + ")");
            return ResponseEntity.ok(respuesta);
        } else {
            return new ResponseEntity<>("Becario no encontrado con ID: " + id, HttpStatus.NOT_FOUND);
        }
    }
}
