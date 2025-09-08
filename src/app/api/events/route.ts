import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")
    const isActive = searchParams.get("isActive")
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")
    
    let whereClause: any = {}
    
    if (type) {
      whereClause.type = type
    }
    
    if (isActive !== null) {
      whereClause.isActive = isActive === "true"
    }
    
    if (startDate && endDate) {
      whereClause.startDate = {
        gte: new Date(startDate),
        lte: new Date(endDate)
      }
    }

    const events = await db.event.findMany({
      where: whereClause,
      include: {
        tickets: {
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
            }
          }
        },
        _count: {
          select: {
            tickets: true
          }
        }
      },
      orderBy: {
        startDate: 'asc'
      }
    })

    // Calculate revenue and tickets sold for each event
    const eventsWithStats = events.map(event => {
      const ticketsSold = event.tickets.length
      const revenue = event.tickets.reduce((sum, ticket) => sum + ticket.price, 0)
      
      return {
        ...event,
        ticketsSold,
        revenue
      }
    })

    return NextResponse.json(eventsWithStats)
  } catch (error) {
    console.error("Error fetching events:", error)
    return NextResponse.json(
      { error: "Error fetching events" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      type,
      startDate,
      endDate,
      location,
      capacity,
      price
    } = body

    const event = await db.event.create({
      data: {
        title,
        description,
        type,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        location,
        capacity: capacity || 0,
        price: price || 0
      },
      include: {
        tickets: {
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
            }
          }
        }
      }
    })

    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error("Error creating event:", error)
    return NextResponse.json(
      { error: "Error creating event" },
      { status: 500 }
    )
  }
}