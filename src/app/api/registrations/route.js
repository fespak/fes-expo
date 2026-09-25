import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import Event from "@/lib/db/models/Event";
import Registration from "@/lib/db/models/Registration";
import mongoose from "mongoose";

export async function POST(request) {
    try {
        await connectDB();

        const body = await request.json();
        const { eventSlug, city, cityDate, formData } = body;

        if (eventSlug === 'study-work-around-the-globe' || eventSlug === 'study-abroad-expo' || eventSlug === 'study-abroad-expo-october-2026') {
            const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({}));
            const adminUser = await User.findOne({});
            const adminUserId = adminUser ? adminUser._id : new mongoose.Types.ObjectId();

            const eventData = {
                name: "Study Abroad EXPO",
                slug: eventSlug,
                description: "Join Pakistan's premier Study Abroad Expo by FES Higher Education Consultants with 23 years of excellence. Meet official university delegates from UK, USA, Australia, Canada, Europe, Malaysia, UAE & more. Get 100% off on application processing fees and on-spot profile assessment.",
                date: new Date("2026-10-29T23:59:59Z"),
                cities: [
                    {
                        name: "Lahore",
                        venue: "FES Office, Lahore",
                        date: new Date("2026-10-19T11:00:00+05:00"),
                        endDate: new Date("2026-10-26T17:00:00+05:00"),
                        multiDayType: "specific",
                        specificDates: [
                            { date: new Date("2026-10-19T11:00:00+05:00"), time: "11:00 AM - 5:00 PM" },
                            { date: new Date("2026-10-26T11:00:00+05:00"), time: "11:00 AM - 5:00 PM" },
                        ],
                    },
                    {
                        name: "Islamabad",
                        venue: "FES Office, Islamabad",
                        date: new Date("2026-10-20T11:00:00+05:00"),
                        endDate: new Date("2026-10-27T17:00:00+05:00"),
                        multiDayType: "specific",
                        specificDates: [
                            { date: new Date("2026-10-20T11:00:00+05:00"), time: "11:00 AM - 5:00 PM" },
                            { date: new Date("2026-10-27T11:00:00+05:00"), time: "11:00 AM - 5:00 PM" },
                        ],
                    },
                    {
                        name: "Rawalpindi",
                        venue: "FES Office, Rawalpindi",
                        date: new Date("2026-10-20T11:00:00+05:00"),
                        endDate: new Date("2026-10-27T17:00:00+05:00"),
                        multiDayType: "specific",
                        specificDates: [
                            { date: new Date("2026-10-20T11:00:00+05:00"), time: "11:00 AM - 5:00 PM" },
                            { date: new Date("2026-10-27T11:00:00+05:00"), time: "11:00 AM - 5:00 PM" },
                        ],
                    },
                    {
                        name: "Peshawar",
                        venue: "FES Office, Peshawar",
                        date: new Date("2026-10-21T11:00:00+05:00"),
                        endDate: new Date("2026-10-28T17:00:00+05:00"),
                        multiDayType: "specific",
                        specificDates: [
                            { date: new Date("2026-10-21T11:00:00+05:00"), time: "11:00 AM - 5:00 PM" },
                            { date: new Date("2026-10-28T11:00:00+05:00"), time: "11:00 AM - 5:00 PM" },
                        ],
                    },
                    { name: "Attock", venue: "FES Office, Attock", date: new Date("2026-10-22T11:00:00+05:00") },
                    { name: "Mardan", venue: "FES Office, Mardan", date: new Date("2026-10-23T11:00:00+05:00") },
                    { name: "Wah Cantt.", venue: "FES Office, Wah Cantt.", date: new Date("2026-10-24T11:00:00+05:00") },
                    { name: "Abbottabad", venue: "FES Office, Abbottabad", date: new Date("2026-10-29T11:00:00+05:00") },
                ],
                coverImage: "/fes-study-abroad-expo.jpg",
                domain: "fesexpo.com",
                isPublic: true,
                createdBy: adminUserId,
                formFields: [
                    { label: "Full Name", fieldType: "text", required: true },
                    { label: "Email Address", fieldType: "email", required: true },
                    { label: "Phone Number", fieldType: "tel", required: true },
                    { label: "Last Education Qualification", fieldType: "select", required: true, options: ["Matric / O-Levels", "Intermediate / A-Levels", "Bachelors", "Masters", "Other"] },
                    { label: "Interested Country", fieldType: "select", required: true, options: ["United Kingdom", "United States", "Australia", "Canada", "Germany", "Ireland", "Malaysia", "Türkiye", "UAE / Dubai", "China", "Other"] }
                ]
            };

            await Event.findOneAndUpdate(
                { slug: eventSlug },
                eventData,
                { upsert: true, new: true }
            );
            console.log(`Registrations API: Successfully self-seeded/updated ${eventSlug} event in DB.`);
        }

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
