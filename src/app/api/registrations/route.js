import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import Event from "@/lib/db/models/Event";
import Registration from "@/lib/db/models/Registration";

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
            const targetDayStr = new Date(cityDate).toDateString();
            validCity = event.cities.find(
                (c) => c.name === city && (new Date(c.date).getTime() === targetDate || new Date(c.date).toDateString() === targetDayStr)
            );

            // If city has specificDates, match against any date in that array
            if (!validCity) {
                validCity = event.cities.find((c) => {
                    if (c.name !== city) return false;
                    if (c.multiDayType === 'specific' && c.specificDates?.length > 0) {
                        return c.specificDates.some((sd) => {
                            const sdDate = new Date(sd.date || sd);
                            return sdDate.getTime() === targetDate || sdDate.toDateString() === targetDayStr;
                        });
                    }
                    return false;
                });
            }

            // Also check range if endDate exists
            if (!validCity) {
                validCity = event.cities.find((c) => {
                    if (c.name !== city) return false;
                    if (c.endDate && c.date) {
                        const start = new Date(c.date).setHours(0, 0, 0, 0);
                        const end = new Date(c.endDate).setHours(23, 59, 59, 999);
                        return targetDate >= start && targetDate <= end;
                    }
                    return false;
                });
            }
        } else {
            // Fallback to just matching city name (backwards compatible)
            validCity = event.cities.find((c) => c.name === city);
        }

        if (!validCity) {
            return NextResponse.json(
                { error: "Invalid city or date for this event" },
                { status: 400 }
            );
        }

        // Create registration in DB
        const registration = await Registration.create({
            eventId: event._id,
            city: city,
            cityDate: cityDate ? new Date(cityDate) : validCity.date,
            formData: formData,
            status: "pending",
        });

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
