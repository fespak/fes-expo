import mongoose, { Schema, models } from "mongoose";

const registrationSchema = new Schema(
  {
    registrationId: {
      type: Number,
      unique: true,
      required: true,
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    cityDate: {
      type: Date, // The specific date for the city the user registered for
      required: true,
    },
    formData: {
      type: Object, // stores dynamic form submissions (JSON)
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "arrived", "not-arrived"],
      default: "pending",
    },
    remarks: [{
      text: {
        type: String,
        required: true,
      },
      addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      }
    }],
  },
  { timestamps: true }
);

// Auto-increment registrationId
registrationSchema.pre("validate", async function () {
  if (this.isNew && !this.registrationId) {
    const last = await mongoose.models.Registration.findOne().sort({ registrationId: -1 });
    this.registrationId = last ? last.registrationId + 1 : 1;
  }
});

const Registration =
  models.Registration || mongoose.model("Registration", registrationSchema);
export default Registration;
