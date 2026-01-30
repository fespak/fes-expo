import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import Event from "@/lib/db/models/Event";

// GET /api/public/events/[slug] - Get specific event details for registration
export async function GET(request, { params }) {
    try {
        await connectDB();

        const { slug } = await params;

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
