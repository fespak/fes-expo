import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import Event from "@/lib/db/models/Event";
import mongoose from "mongoose";

// GET /api/public/events/[slug] - Get specific event details for registration
export async function GET(request, { params }) {
    try {
        await connectDB();

        const { slug } = await params;

        if (slug === 'study-work-around-the-globe') {
            const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({}));
            const adminUser = await User.findOne({});
            const adminUserId = adminUser ? adminUser._id : new mongoose.Types.ObjectId();

            const eventData = {
                name: "Study + Work Around the Globe",
                slug: "study-work-around-the-globe",
                description: "Join Pakistan's premier international education and career event. Meet representatives from Malaysia, China, Türkiye, South Korea, Thailand, and Dubai. Get 100% off on processing fee, one-on-one counselling, and visa guidance.",
                date: new Date("2026-07-18T23:59:59Z"),
                cities: [
                    { name: "Peshawar", venue: "FES Office, Peshawar", date: new Date("2026-07-11T11:00:00+05:00") },
                    { name: "Abbottabad", venue: "FES Office, Abbottabad", date: new Date("2026-07-13T11:00:00+05:00") },
                    { name: "Attock", venue: "FES Office, Attock", date: new Date("2026-07-14T11:00:00+05:00") },
                    { name: "Mardan", venue: "FES Office, Mardan", date: new Date("2026-07-15T11:00:00+05:00") },
                    { name: "Rawalpindi", venue: "FES Office, Rawalpindi", date: new Date("2026-07-16T11:00:00+05:00") },
                    { name: "Lahore", venue: "FES Office, Lahore", date: new Date("2026-07-18T11:00:00+05:00") }
                ],
                coverImage: "/images/hero3.jpeg",
                domain: "fesexpo.com",
                isPublic: true,
                createdBy: adminUserId,
                formFields: [
                    { label: "Full Name", fieldType: "text", required: true },
                    { label: "Email Address", fieldType: "email", required: true },
                    { label: "Phone Number", fieldType: "tel", required: true },
                    { label: "Last Education Qualification", fieldType: "select", required: true, options: ["Matric / O-Levels", "Intermediate / A-Levels", "Bachelors", "Masters", "Other"] },
                    { label: "Interested Country", fieldType: "select", required: true, options: ["Malaysia", "China", "Türkiye", "South Korea", "Thailand", "Dubai"] }
                ]
            };

            await Event.findOneAndUpdate(
                { slug: "study-work-around-the-globe" },
                eventData,
                { upsert: true, new: true }
            );
            console.log('Event API: Successfully self-seeded/updated study-work-around-the-globe event in DB.');
        }

        console.log(`Event API: Searching for slug "${slug}"`);

        // First try to find by slug, then by name if slug doesn't exist
        let event = await Event.findOne({
            slug: slug,
            // isPublic: true, // Temporarily commented out for testing
            date: { $gte: new Date() }
        })
            .populate('cities')
            .select('name description date cities coverImage slug domain isPublic formFields')
            .lean();

        // If not found by slug, try to find by name (for existing events without slugs)
        if (!event) {
            // Convert slug back to name format for searching
            const nameQuery = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            console.log(`Event API: Trying name search for "${nameQuery}"`);
            event = await Event.findOne({
                name: { $regex: nameQuery, $options: 'i' },
                // isPublic: true, // Temporarily commented out for testing
                date: { $gte: new Date() }
            })
                .populate('cities')
                .select('name description date cities coverImage slug domain isPublic formFields')
                .lean();
        }

        console.log(`Event API: Found event:`, event ? event.name : 'null');

        if (!event) {
            return NextResponse.json(
                { error: 'Event not found or not available for registration' },
                { status: 404 }
            );
        }

        return NextResponse.json(event);
    } catch (error) {
        console.error('Error fetching event:', error);
        return NextResponse.json(
            { error: 'Failed to fetch event' },
            { status: 500 }
        );
    }
}
