'use strict';

// Pares de "palabra parecida" en español: el grupo recibe una palabra del par y el intruso la otra.
(function (root) {
  const PAIRS = {
    Comida: ['Pizza|Lasaña', 'Hamburguesa|Perro caliente', 'Panqueques|Waffles', 'Helado|Paleta', 'Dona|Churro', 'Galleta|Brownie', 'Taco|Burrito',
      'Empanada|Arepa', 'Kétchup|Mostaza', 'Papas fritas|Aros de cebolla', 'Magdalena|Croissant', 'Batido|Licuado', 'Tortilla|Quesadilla', 'Sopa|Guiso', 'Flan|Arroz con leche'],
    Animales: ['León|Tigre', 'Perro|Lobo', 'Gato|Zorro', 'Delfín|Tiburón', 'Rana|Sapo', 'Caballo|Cebra', 'Cocodrilo|Lagarto', 'Águila|Búho', 'Conejo|Hámster',
      'Abeja|Avispa', 'Mariposa|Polilla', 'Oveja|Cabra', 'Camello|Llama', 'Pingüino|Gaviota', 'Oso|Panda'],
    Lugares: ['Playa|Piscina', 'Hospital|Farmacia', 'Escuela|Universidad', 'Aeropuerto|Estación de tren', 'Supermercado|Centro comercial', 'Biblioteca|Librería',
      'Cine|Teatro', 'Zoológico|Granja', 'Castillo|Palacio', 'Bosque|Selva', 'Desierto|Playa', 'Hotel|Camping', 'Estadio|Gimnasio', 'Cueva|Túnel', 'Isla|Barco'],
    Profesiones: ['Médico|Enfermera', 'Cocinero|Panadero', 'Piloto|Astronauta', 'Policía|Detective', 'Bombero|Salvavidas', 'Profesor|Director', 'Dentista|Médico',
      'Fontanero|Electricista', 'Cantante|Actor', 'Barbero|Peluquero', 'Camarero|Cajero', 'Taxista|Conductor de autobús', 'Pintor|Fotógrafo', 'Juez|Abogado', 'Granjero|Jardinero'],
    Objetos: ['Tenedor|Cuchara', 'Lápiz|Bolígrafo', 'Almohada|Manta', 'Reloj|Despertador', 'Celular|Tableta', 'Mochila|Maleta', 'Gafas|Gafas de sol', 'Martillo|Destornillador',
      'Taza|Vaso', 'Escoba|Fregona', 'Vela|Lámpara', 'Tijeras|Cuchillo', 'Tetera|Olla', 'Peine|Cepillo', 'Toalla|Manta'],
    Deportes: ['Fútbol|Rugby', 'Baloncesto|Vóley', 'Tenis|Bádminton', 'Surf|Skate', 'Esquí|Snowboard', 'Boxeo|Karate', 'Natación|Buceo', 'Atletismo|Ciclismo',
      'Golf|Minigolf', 'Ajedrez|Damas', 'Bolos|Billar', 'Béisbol|Críquet', 'Yoga|Pilates', 'Remo|Vela', 'Fútbol americano|Rugby'],
    'Películas y series': ['Star Wars|Star Trek', 'Harry Potter|El Señor de los Anillos', 'Batman|Superman', 'Spider-Man|Iron Man', 'Frozen|Moana', 'Shrek|Madagascar',
      'Toy Story|Cars', 'Los Simpson|Padre de familia', 'El Chavo del 8|El Chapulín Colorado', 'Tom y Jerry|Looney Tunes', 'Jurassic Park|King Kong', 'Up|Coco',
      'Buscando a Nemo|La Sirenita', 'La Era de Hielo|Kung Fu Panda', 'Cazafantasmas|Hombres de Negro'],
    'Países y ciudades': ['Brasil|Argentina', 'España|Portugal', 'Francia|Italia', 'Japón|China', 'Canadá|Estados Unidos', 'México|Perú', 'Chile|Colombia',
      'París|Londres', 'Nueva York|Los Ángeles', 'Roma|Venecia', 'Madrid|Barcelona', 'Tokio|Seúl', 'Dubái|Las Vegas', 'Cancún|Miami', 'Berlín|Ámsterdam'],
    Escuela: ['Estuche|Mochila', 'Examen|Tarea', 'Matemáticas|Ciencias', 'Historia|Geografía', 'Profesor|Director', 'Recreo|Almuerzo', 'Regla|Calculadora',
      'Cuaderno|Libro', 'Tiza|Marcador', 'Excursión|Campamento', 'Biblioteca|Aula', 'Pegamento|Cinta', 'Mapa|Globo terráqueo', 'Uniforme|Disfraz', 'Timbre|Alarma'],
    Cuerpo: ['Mano|Pie', 'Dedo|Dedo del pie', 'Codo|Rodilla', 'Ojo|Oreja', 'Boca|Nariz', 'Pelo|Barba', 'Diente|Lengua', 'Corazón|Pulmones', 'Muñeca|Tobillo',
      'Hombro|Cadera', 'Ceja|Pestaña', 'Mejilla|Barbilla', 'Cuello|Espalda', 'Cerebro|Estómago', 'Piel|Huesos'],
    Casa: ['Sofá|Cama', 'Ducha|Bañera', 'Ventana|Puerta', 'Mesa|Escritorio', 'Alfombra|Felpudo', 'Ventilador|Aire acondicionado', 'Nevera|Congelador', 'Jardín|Balcón',
      'Lavadora|Lavavajillas', 'Cortina|Persiana', 'Escaleras|Ascensor', 'Tejado|Techo', 'Columpio|Hamaca', 'Silla|Taburete', 'Lámpara|Plafón'],
  };
  if (typeof module !== 'undefined') module.exports = PAIRS; else root.INTRUSO_PAIRS_ES = PAIRS;
})(this);
