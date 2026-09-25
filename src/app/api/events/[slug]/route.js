import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import Event from "@/lib/db/models/Event";
import mongoose from "mongoose";

// GET /api/public/events/[slug] - Get specific event details for registration
export async function GET(request, { params }) {
    try {
        await connectDB();

        const { slug } = await params;

        if (slug === 'study-work-around-the-globe' || slug === 'study-abroad-expo' || slug === 'study-abroad-expo-october-2026') {
            const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({}));
            const adminUser = await User.findOne({});
            const adminUserId = adminUser ? adminUser._id : new mongoose.Types.ObjectId();

            const eventData = {
                name: "Study Abroad EXPO",
                slug: slug,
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
                { slug: slug },
                eventData,
                { upsert: true, new: true }
            );
            console.log(`Event API: Successfully self-seeded/updated ${slug} event in DB.`);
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
