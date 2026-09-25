import mongoose, { Schema, models, CallbackWithoutResultAndOptionalError } from "mongoose";

const eventSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    cities: [
      {
        name: { type: String, required: true }, // e.g., "Islamabad"
        venue: { type: String },
        date: { type: Date, required: true }, // Primary/first date specific to this city
        endDate: { type: Date }, // Optional end date for multi-day continuous range
        multiDayType: {
          type: String,
          enum: ["range", "specific"],
          default: "range",
        },
        specificDates: [
          {
            date: { type: Date, required: true },
            time: { type: String, default: "12:00" },
            endTime: { type: String },
          },
        ],
      },
    ],
    formFields: [
      {
        label: { type: String, required: true },   // e.g., "Full Name"
        fieldType: { type: String, required: true }, // e.g., "text", "select", "radio", "number", "date", "checkbox"
        required: { type: Boolean, default: false },
        options: [String],                         // for dropdown/radio fields
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    coverImage: { type: String },
    domain: {
      type: String,
      default: 'fes-portal.com'
    },
    isPublic: {
      type: Boolean,
      default: true
    },
  },
  { timestamps: true }
);

// Auto-generate slug from name
eventSchema.pre("save", function (next: CallbackWithoutResultAndOptionalError) {
  if (this.isModified("name") && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
  next();
});

const Event = models.Event || mongoose.model("Event", eventSchema);
export default Event;


