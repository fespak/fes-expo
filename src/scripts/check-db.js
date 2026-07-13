const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '..', '.env');
console.log('Env path:', envPath);
let uri = '';
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/^MONGODB_URI=(.*)$/m);
  if (match) {
    uri = match[1].trim();
  }
}

if (!uri) {
  console.error('No MONGODB_URI found in env');
  process.exit(1);
}

console.log('Connecting to:', uri);

const eventSchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  date: Date,
  cities: [{
    name: String,
    venue: String,
    date: Date
  }],
  coverImage: String,
  domain: String,
  isPublic: Boolean
}, { collection: 'events' });

const Event = mongoose.models.Event || mongoose.model('Event', eventSchema);

async function check() {
  try {
    await mongoose.connect(uri);
    console.log('Connected!');
    const events = await Event.find({});
    console.log('Found events:', events.length);
    for (const e of events) {
      console.log('Event Details:', {
        id: e._id,
        name: e.name,
        slug: e.slug,
        date: e.date,
        cities: e.cities,
        coverImage: e.coverImage
      });
    }
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.disconnect();
  }
}

check();
