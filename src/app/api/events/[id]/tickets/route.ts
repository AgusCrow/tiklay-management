import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const tickets = await db.eventTicket.findMany({
      where: { eventId: params.id },
      include: {
        student: {
          include: {
            user: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        user: {
          select: {
            name: true,
            email: true
          }
        },
        event: {
          select: {
            title: true,
            startDate: true,
            endDate: true,
            location: true,
            price: true
          }
        }
      },
      orderBy: {
        purchasedAt: 'desc'
      }
    })

    return NextResponse.json(tickets)
  } catch (error) {
    console.error("Error fetching event tickets:", error)
    return NextResponse.json(
      { error: "Error fetching event tickets" },
      { status: 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const {
      studentId,
      userId,
      price
    } = body

    // Check if event exists and has capacity
    const event = await db.event.findUnique({
      where: { id: params.id }
    })

    if (!event) {
      return NextResponse.json(
        { error: "Event not found" },
        { status: 404 }
      )
    }

    // Check capacity
    const ticketCount = await db.eventTicket.count({
      where: { 
        eventId: params.id,
        status: "active"
      }
    })

    if (ticketCount >= event.capacity) {
      return NextResponse.json(
        { error: "Event is full" },
        { status: 400 }
      )
    }

    // Generate unique ticket code
    const ticketCode = `TIX-${params.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Create ticket
    const ticket = await db.eventTicket.create({
      data: {
        eventId: params.id,
        studentId,
        userId,
        ticketCode,
        price: price || event.price || 0
      },
      include: {
        student: {
          include: {
            user: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        user: {
          select: {
            name: true,
            email: true
          }
        },
        event: {
          select: {
            title: true,
            startDate: true,
            endDate: true,
            location: true
          }
        }
      }
    })

    return NextResponse.json(ticket, { status: 201 })
  } catch (error) {
    console.error("Error creating event ticket:", error)
    return NextResponse.json(
      { error: "Error creating event ticket" },
      { status: 500 }
    )
  }
}