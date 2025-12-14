import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Superhero from './models/superheroe.js';

dotenv.config();

async function seedSuperheroes() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Conectado a MongoDB Atlas');

    await Superhero.deleteMany({});

    const superheroes = [
      { name: 'Clark Kent', alias: 'Superman', superpower: 'Super fuerza, vuelo, visión láser', team: 'Justice League', image: 'superman.jpg' },
      { name: 'Bruce Wayne', alias: 'Batman', superpower: 'Intelecto, artes marciales, detective', team: 'Justice League', image: 'batman.jpg' },
      { name: 'Diana Prince', alias: 'Wonder Woman', superpower: 'Fuerza, agilidad, combate', team: 'Justice League', image: 'wonderwoman.jpg' },
      { name: 'Peter Parker', alias: 'Spider-Man', superpower: 'Sentido arácnido, agilidad, trepar paredes', team: 'Avengers', image: 'spiderman.jpg' },
      { name: 'Tony Stark', alias: 'Iron Man', superpower: 'Traje tecnológico, inteligencia', team: 'Avengers', image: 'ironman.jpg' }
    ];

    await Superhero.insertMany(superheroes);
    console.log('Superhéroes cargados en la DB');

    await mongoose.connection.close();
    console.log('Conexión cerrada');
  } catch (err) {
    console.error('Error en seed:', err);
  }
}

seedSuperheroes();

