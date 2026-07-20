import mongoose from 'mongoose';

const legalInformationSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: [
      'Women Rights',
      'Child Rights',
      'Labour Rights',
      'Consumer Rights',
      'Property Rights',
      'Cyber Crime Awareness',
    ],
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  // Keyed by language code (e.g. 'ta', 'hi', 'te', 'ml', 'kn', 'bn', 'mr')
  translations: {
    type: Map,
    of: {
      title: { type: String, required: true },
      description: { type: String, required: true }
    },
    default: {}
  },
  availableLanguages: {
    type: [String],
    default: ['en']
  }
}, { timestamps: true });

const LegalInformation = mongoose.model('LegalInformation', legalInformationSchema);
export default LegalInformation;
