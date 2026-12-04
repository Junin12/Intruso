'use strict';

// Banco de palabras en español (mismo formato que words.js). Solo categorías universales.
(function (root) {
  const WORDS = {
    Comida: [
      'Pizza', 'Hamburguesa', 'Perro caliente', 'Panqueques', 'Espaguetis', 'Lasaña', 'Sushi', 'Tacos', 'Burrito', 'Empanada', 'Pollo frito',
      'Papas fritas', 'Helado', 'Chocolate', 'Palomitas', 'Dona', 'Churros', 'Flan', 'Tarta de manzana', 'Galleta', 'Sándwich', 'Ensalada',
      'Sopa', 'Tortilla', 'Paella', 'Arepa', 'Quesadilla', 'Guacamole', 'Cereal', 'Tostada', 'Queso', 'Yogur', 'Bistec', 'Albóndigas',
      'Fideos', 'Croissant', 'Magdalena', 'Limonada', 'Batido', 'Chocolate caliente', 'Sandía', 'Plátano', 'Fresa', 'Piña', 'Mango', 'Uvas',
      'Aguacate', 'Arroz con leche',
    ],
    Animales: [
      'Perro', 'Gato', 'León', 'Tigre', 'Elefante', 'Jirafa', 'Cebra', 'Mono', 'Gorila', 'Panda', 'Koala', 'Canguro', 'Pingüino', 'Delfín',
      'Tiburón', 'Ballena', 'Pulpo', 'Cangrejo', 'Tortuga', 'Rana', 'Serpiente', 'Cocodrilo', 'Águila', 'Búho', 'Loro', 'Flamenco', 'Pavo real',
      'Gallina', 'Vaca', 'Cerdo', 'Caballo', 'Oveja', 'Cabra', 'Conejo', 'Hámster', 'Ardilla', 'Zorro', 'Lobo', 'Oso', 'Ciervo', 'Camello',
      'Hipopótamo', 'Rinoceronte', 'Abeja', 'Mariposa', 'Araña', 'Hormiga', 'Murciélago',
    ],
    Lugares: [
      'Playa', 'Hospital', 'Escuela', 'Aeropuerto', 'Supermercado', 'Biblioteca', 'Museo', 'Zoológico', 'Parque', 'Cine', 'Restaurante',
      'Panadería', 'Gimnasio', 'Piscina', 'Iglesia', 'Castillo', 'Granja', 'Bosque', 'Desierto', 'Montaña', 'Isla', 'Selva', 'Cueva', 'Volcán',
      'Banco', 'Cárcel', 'Comisaría', 'Estación de bomberos', 'Estación de tren', 'Parada de autobús', 'Hotel', 'Camping', 'Estadio', 'Circo',
      'Parque de diversiones', 'Centro comercial', 'Oficina', 'Cocina', 'Baño', 'Garaje', 'Faro', 'Estación espacial', 'Barco pirata',
      'Submarino', 'Iglú', 'Casa embrujada',
    ],
    Profesiones: [
      'Médico', 'Enfermera', 'Profesor', 'Bombero', 'Policía', 'Cocinero', 'Piloto', 'Astronauta', 'Granjero', 'Dentista', 'Abogado', 'Juez',
      'Ingeniero', 'Arquitecto', 'Científico', 'Veterinario', 'Fontanero', 'Electricista', 'Mecánico', 'Carpintero', 'Pintor', 'Fotógrafo',
      'Periodista', 'Actor', 'Cantante', 'Bailarín', 'Mago', 'Payaso', 'Camarero', 'Barbero', 'Peluquero', 'Panadero', 'Carnicero', 'Cajero',
      'Cartero', 'Taxista', 'Conductor de autobús', 'Salvavidas', 'Jardinero', 'Bibliotecario', 'Programador', 'Soldado', 'Marinero',
      'Detective', 'Guía turístico', 'Entrenador', 'Árbitro',
    ],
    Objetos: [
      'Paraguas', 'Tijeras', 'Martillo', 'Cepillo de dientes', 'Espejo', 'Almohada', 'Manta', 'Lámpara', 'Reloj', 'Llave', 'Billetera',
      'Mochila', 'Maleta', 'Gafas', 'Celular', 'Computadora', 'Cámara', 'Auriculares', 'Control remoto', 'Vela', 'Escoba', 'Cubo', 'Escalera',
      'Cuerda', 'Linterna', 'Pila', 'Lápiz', 'Goma de borrar', 'Cuaderno', 'Grapadora', 'Calculadora', 'Cuchara', 'Tenedor', 'Cuchillo',
      'Plato', 'Taza', 'Botella', 'Sartén', 'Tetera', 'Nevera', 'Microondas', 'Tostadora', 'Secador de pelo', 'Peine', 'Jabón', 'Toalla',
      'Globo',
    ],
    Deportes: [
      'Fútbol', 'Baloncesto', 'Vóley', 'Tenis', 'Béisbol', 'Fútbol americano', 'Golf', 'Natación', 'Boxeo', 'Karate', 'Judo', 'Surf',
      'Skate', 'Esquí', 'Snowboard', 'Hockey sobre hielo', 'Patinaje', 'Ciclismo', 'Atletismo', 'Maratón', 'Gimnasia', 'Bolos', 'Ping-pong',
      'Bádminton', 'Rugby', 'Balonmano', 'Tiro con arco', 'Esgrima', 'Escalada', 'Remo', 'Vela', 'Buceo', 'Lucha libre', 'Equitación',
      'Ajedrez', 'Dardos', 'Billar', 'Yoga', 'Fórmula 1', 'Motocross', 'Halterofilia',
    ],
    'Películas y series': [
      'Star Wars', 'Harry Potter', 'Titanic', 'El Rey León', 'Frozen', 'Toy Story', 'Shrek', 'Buscando a Nemo', 'Spider-Man', 'Batman',
      'Superman', 'Los Vengadores', 'Jurassic Park', 'Volver al Futuro', 'E.T.', 'Mi pobre angelito', 'Los Simpson', 'Bob Esponja',
      'El Chavo del 8', 'Stranger Things', 'Pokémon', 'Scooby-Doo', 'Tom y Jerry', 'Mickey Mouse', 'Cenicienta', 'Aladdín', 'Moana', 'Coco',
      'Up', 'Cars', 'Minions', 'Kung Fu Panda', 'La Era de Hielo', 'Madagascar', 'Piratas del Caribe', 'Matrix', 'Rocky', 'Indiana Jones',
      'James Bond', 'Cazafantasmas', 'El Mago de Oz', 'King Kong',
    ],
    'Países y ciudades': [
      'Brasil', 'Argentina', 'México', 'Canadá', 'Estados Unidos', 'Japón', 'China', 'India', 'Australia', 'Egipto', 'Francia', 'Italia',
      'España', 'Alemania', 'Inglaterra', 'Portugal', 'Rusia', 'Grecia', 'Perú', 'Chile', 'Colombia', 'París', 'Londres', 'Nueva York',
      'Tokio', 'Roma', 'Madrid', 'Barcelona', 'Lisboa', 'Río de Janeiro', 'Buenos Aires', 'Ciudad de México', 'Los Ángeles', 'Las Vegas',
      'Dubái', 'Sídney', 'El Cairo', 'Venecia', 'Ámsterdam', 'Berlín', 'Moscú', 'Cancún', 'Miami',
    ],
    Escuela: [
      'Profesor', 'Pizarra', 'Tiza', 'Pupitre', 'Mochila', 'Estuche', 'Regla', 'Pegamento', 'Tarea', 'Examen', 'Boletín de notas', 'Recreo',
      'Lonchera', 'Comedor', 'Director', 'Aula', 'Biblioteca', 'Educación física', 'Matemáticas', 'Historia', 'Geografía', 'Ciencias',
      'Clase de arte', 'Clase de música', 'Dictado', 'Excursión', 'Autobús escolar', 'Uniforme', 'Graduación', 'Cuaderno', 'Diccionario',
      'Globo terráqueo', 'Mapa', 'Microscopio', 'Calculadora', 'Marcador', 'Timbre', 'Casillero', 'Castigo', 'Vacaciones',
    ],
    Cuerpo: [
      'Cabeza', 'Pelo', 'Ojo', 'Oreja', 'Nariz', 'Boca', 'Diente', 'Lengua', 'Labios', 'Barbilla', 'Cuello', 'Hombro', 'Brazo', 'Codo',
      'Mano', 'Dedo', 'Pulgar', 'Uña', 'Pecho', 'Espalda', 'Barriga', 'Ombligo', 'Pierna', 'Rodilla', 'Pie', 'Dedo del pie', 'Talón',
      'Tobillo', 'Corazón', 'Cerebro', 'Pulmones', 'Estómago', 'Huesos', 'Piel', 'Ceja', 'Pestaña', 'Mejilla', 'Frente', 'Muñeca', 'Cadera',
    ],
    Casa: [
      'Sofá', 'Cama', 'Mesa', 'Silla', 'Armario', 'Estantería', 'Alfombra', 'Cortina', 'Ventana', 'Puerta', 'Escaleras', 'Tejado', 'Chimenea',
      'Jardín', 'Valla', 'Buzón', 'Timbre', 'Fregadero', 'Ducha', 'Bañera', 'Inodoro', 'Lavadora', 'Aspiradora', 'Plancha', 'Ventilador',
      'Aire acondicionado', 'Televisor', 'Cojín', 'Percha', 'Cesto de ropa', 'Basurero', 'Felpudo', 'Maceta', 'Portarretratos',
      'Despertador', 'Lamparita', 'Litera', 'Hamaca', 'Columpio', 'Balcón',
    ],
  };
  if (typeof module !== 'undefined') module.exports = WORDS; else root.INTRUSO_WORDS_ES = WORDS;
})(this);
