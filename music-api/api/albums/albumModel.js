import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const AlbumSchema = new Schema({
  title: { type: String, required: true },
  band: { type: String, required: true },
  type: { type: String, enum: ["Full-length", "EP", "Single", "Demo", "Split", "Live", "Compilation"], required: true },
  genre: { type: String, enum: ["Black Metal", "Death Metal", "Doom Metal", "Thrash Metal", "Heavy Metal", "Power Metal", "Progressive Metal", "Post-Metal", "Hardcore", "Shoegaze", "Other"], required: true },
  releaseDate: Date,
  label: String,
  country: String,
  coverUrl: String,
  tracklist: [String],
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});


const dateValidator = (date) => {
  return date <= new Date();
};

const urlValidator = (url) => {
  return !url || /^https?:\/\/.+/i.test(url);
};

AlbumSchema.path("releaseDate").validate(dateValidator, 'Release date cannot be in the future');
AlbumSchema.path("coverUrl").validate(urlValidator, 'Cover URL must start with http:// or https://');

export default mongoose.model('Album', AlbumSchema);