import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import Event from "@/lib/db/models/Event";
import Registration from "@/lib/db/models/Registration";
import { sendRegistrationEmail } from "@/email/sendRegistrationEmail";

export async function POST(request) {
    try {
        await connectDB();

        const body = await request.json();
        const { eventSlug, city, cityDate, formData } = body;

        // Validate required fields
        if (!eventSlug || !city || !formData) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Find event by slug or name
        let event = await Event.findOne({
            slug: eventSlug,
            date: { $gte: new Date() },
        });

        if (!event) {
            const nameQuery = eventSlug.replace(/-/g, " ").replace(/\b\w/g, (l) =>
                l.toUpperCase()
            );
            event = await Event.findOne({
                name: { $regex: nameQuery, $options: "i" },
                date: { $gte: new Date() },
            });
        }

        if (!event) {
            return NextResponse.json(
                { error: "Event not found or not available for registration" },
                { status: 404 }
            );
        }

        // Validate city (and date if provided for multi-day same city events)
        let validCity;
        if (cityDate) {
            // If cityDate is provided, match both city name and date
            const targetDate = new Date(cityDate).getTime();
            validCity = event.cities.find(
                (c) => c.name === city && new Date(c.date).getTime() === targetDate
            );
        } else {
            // Fallback to just matching city name (backwards compatible)
            validCity = event.cities.find((c) => c.name === city);
        }

        if (!validCity) {
            return NextResponse.json(
                { error: "Invalid city for this event" },
                { status: 400 }
            );
        }

        // Create registration in DB
        const registration = await Registration.create({
            eventId: event._id,
            city: city,
            cityDate: validCity.date,
            formData: formData,
            status: "pending",
        });

        // ✅ Send confirmation email
        try {
            // Dynamically get email and name from formData
            const emailKey = Object.keys(formData).find((key) =>
                key.toLowerCase().includes("email")
            );
            const email = emailKey ? formData[emailKey] : null;

            const nameKey = Object.keys(formData).find((key) =>
                key.toLowerCase().includes("name")
            );
            const name = nameKey ? formData[nameKey] : "Participant";

            if (email) {
                await sendRegistrationEmail({
                    to: email,
                    name: name,
                    eventName: event.name,
                    registrationId: registration.registrationId,
                });
                console.log("✅ Confirmation email sent to:", email);
            } else {
                console.warn("⚠️ No email field found in formData:", formData);
            }
        } catch (emailError) {
            console.error("❌ Failed to send confirmation email:", emailError);
        }

        return NextResponse.json({
            success: true,
            registrationId: registration.registrationId,
            message: "Registration submitted successfully",
        });
    } catch (error) {
        console.error("Error creating registration:", error);
        return NextResponse.json(
            { error: "Failed to create registration" },
            { status: 500 }
        );
    }
}
