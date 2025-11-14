$(document).ready(function() {

    const API_RICKMORTY = 'https://rickandmortyapi.com/api/character';
    const API_POKEMON = 'https://pokeapi.co/api/v2/pokemon?limit=20';
    const API_RANDOMUSER = 'https://randomuser.me/api/';

    const API_BECARIOS = '/api/becarios';
    const API_KEY_SECRET = 'api-key-becario-123';

    let totalDePersonajes = 0;
    let totalDeExploradores = 0;
    let totalBecarios = 0;
    let totalDeConsultasAPI = 0;

    function actualizarDashboard() {
        $('#total-personajes').text(totalDePersonajes);
        $('#total-exploradores').text(totalDeExploradores);
        $('#total-becarios').text(totalBecarios);
        $('#total-consultas').text(totalDeConsultasAPI);
    }

    function cargarRickYMorty() {
        totalDeConsultasAPI++;

        $.ajax({
            url: API_RICKMORTY,
            method: 'GET',
            success: function(data) {
                let galeria = $('#galeria-rickmorty').empty();
                let personajes = data.results;

                totalDePersonajes += personajes.length;

                personajes.forEach(function(personaje) {
                    let cardHtml = `
                        <div class="card" data-personaje-id="${personaje.id}">
                            <img src="${personaje.image}" alt="${personaje.name}">
                            <h4>${personaje.name}</h4>
                            <p>Universo de Rick y Morty</p>
                        </div>
                    `;

                    let $card = $(cardHtml);

                    $card.on('click', function() {
                        mostrarModal(personaje);
                    });

                    galeria.append($card);
                });

                actualizarDashboard();
            },
            error: function(err) {
                console.error("Error cargando Rick y Morty:", err);
                $('#galeria-rickmorty').html("<p>Error al cargar datos.</p>");
            }
        });
    }

    function cargarPokemon() {
        totalDeConsultasAPI++;

        $.ajax({
            url: API_POKEMON,
            method: 'GET',
            success: function(data) {
                let galeria = $('#galeria-pokemon').empty();

                totalDePersonajes += data.results.length;

                data.results.forEach(function(pokemon) {
                    totalDeConsultasAPI++;
                    $.ajax({
                        url: pokemon.url,
                        method: 'GET',
                        success: function(pokeData) {
                            let cardHtml = `
                                <div class="card" data-pokemon-id="${pokeData.id}">
                                    <img src="${pokeData.sprites.front_default}" alt="${pokeData.name}">
                                    <h4>${pokeData.name}</h4>
                                    <p>Universo: Pokémon</p>
                                </div>
                            `;

                            let $card = $(cardHtml);

                            $card.on('click', function() {
                                mostrarModal(pokeData);
                            });

                            galeria.append($card);
                        },
                        error: function(err) { console.error("Error cargando detalle de Pokémon:", err); }
                    });
                });

                actualizarDashboard();
            },
            error: function(err) {
                console.error("Error cargando Pokémon:", err);
                $('#galeria-pokemon').html("<p>Error al cargar datos.</p>");
            }
        });
    }

    function mostrarModal(datos) {
        let datosFormateados = JSON.stringify(datos, null, 2);
        $('#modal-data').text(datosFormateados);
        $('#modal').show();
    }

    $('#modal-close').on('click', function() {
        $('#modal').hide();
    });

    function inventarRango() {
        let rangos = ["Explorador Junior", "Agente de Campo", "Analista de Datos", "Estratega Multiversal", "Recluta"];
        return rangos[Math.floor(Math.random() * rangos.length)];
    }

    function cargarExploradores(cantidad) {
        totalDeConsultasAPI++;

        $.ajax({
            url: `${API_RANDOMUSER}?results=${cantidad}`,
            method: 'GET',
            success: function(data) {
                let galeria = $('#galeria-exploradores');

                totalDeExploradores += data.results.length;

                data.results.forEach(function(usuario) {
                    let rango = inventarRango();
                    let cardHtml = `
                        <div class="card">
                            <img src="${usuario.picture.large}" alt="${usuario.name.first}">
                            <h4>${usuario.name.first} ${usuario.name.last}</h4>
                            <p>País: ${usuario.location.country}</p>
                            <p>Email: ${usuario.email}</p>
                            <p>Rango: ${rango}</p>
                            <button class="btn-eliminar-explorador">Eliminar</button>
                        </div>
                    `;

                    let $card = $(cardHtml);

                    $card.find('.btn-eliminar-explorador').on('click', function() {
                        $card.remove();
                        totalDeExploradores--;
                        actualizarDashboard();
                    });

                    galeria.append($card);
                });

                actualizarDashboard();
            },
            error: function(err) { console.error("Error cargando exploradores:", err); }
        });
    }

    $('#btn-reclutar').on('click', function() {
        cargarExploradores(1);
    });

    function cargarBecarios() {
        totalDeConsultasAPI++;

        $.ajax({
            url: API_BECARIOS,
            method: 'GET',
            headers: {
                'X-API-KEY': API_KEY_SECRET
            },
            success: function(becarios) {
                let tablaBody = $('#tabla-becarios tbody').empty();
                totalBecarios = becarios.length;

                becarios.forEach(function(becario) {
                    tablaBody.append(`
                        <tr>
                            <td>${becario.id}</td>
                            <td>${becario.nombreCompleto}</td>
                            <td>${becario.carrera}</td>
                            <td>${becario.email}</td>
                            <td>
                                <button class="btn-eliminar-becario" data-id="${becario.id}">Eliminar</button>
                            </td>
                        </tr>
                    `);
                });
                actualizarDashboard();
            },
            error: function(err) {
                console.error("Error al cargar becarios:", err);
                alert("Error al cargar becarios. ¿La API Key es correcta? ¿El servidor Java está corriendo?");
            }
        });
    }

    $('#form-crear-becario').on('submit', function(event) {
        event.preventDefault();
        totalDeConsultasAPI++;

        let nombre = $('#nombre').val();
        let email = $('#email').val();
        if (nombre.trim() === '' || email.trim() === '') {
            alert('Nombre y Email son obligatorios.');
            return;
        }

        let nuevoBecario = {
            nombreCompleto: nombre,
            carrera: $('#carrera').val(),
            universidad: $('#universidad').val(),
            email: email,
            pais: $('#pais').val(),
            estado: $('#estado').val()
        };

        $.ajax({
            url: API_BECARIOS,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(nuevoBecario),
            headers: {
                'X-API-KEY': API_KEY_SECRET
            },
            success: function() {
                alert('¡Becario creado con éxito!');
                $('#form-crear-becario')[0].reset();
                cargarBecarios();
            },
            error: function(err) {
                console.error("Error al crear becario:", err);
                alert('Error al crear: ' + (err.responseText || "Error desconocido"));
            }
        });
    });

    $('#tabla-becarios').on('click', '.btn-eliminar-becario', function() {
        let becarioId = $(this).data('id');

        if (!confirm('¿Estás seguro de que deseas eliminar a este becario?')) {
            return;
        }

        totalDeConsultasAPI++;

        $.ajax({
            url: `${API_BECARIOS}/${becarioId}`,
            method: 'DELETE',
            headers: {
                'X-API-KEY': API_KEY_SECRET
            },
            success: function(response) {
                alert(response.mensaje || 'Becario eliminado');
                cargarBecarios();
            },
            error: function(err) {
                console.error("Error al eliminar becario:", err);
                alert('Error al eliminar: ' + (err.responseText || "Error desconocido"));
            }
        });
    });

    cargarRickYMorty();
    cargarPokemon();
    cargarExploradores(10);
    cargarBecarios();
});