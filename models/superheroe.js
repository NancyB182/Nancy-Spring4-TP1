import mongoose from 'mongoose';

const superheroSchema = new mongoose.Schema({
  name: { type: String, required: true },
  alias: String,
  superpower: String,
  team: String,
  image: String
});

export default mongoose.model('Superhero', superheroSchema);
