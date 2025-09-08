import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const weekStart = searchParams.get("weekStart")
    const classId = searchParams.get("classId")

    let whereClause: any = {}
    
    if (classId) {
      whereClause.classId = classId
    }

    const schedules = await db.schedule.findMany({
      where: whereClause,
      include: {
        class: {
          include: {
            activity: true,
            teacher: {
              include: {
                user: {
                  select: {
                    name: true,
                    email: true
                  }
                }
              }
            },
            enrollments: {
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
        },
        attendances: {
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
      },
      orderBy: {
        dayOfWeek: 'asc'
      }
    })

    // If weekStart is provided, filter attendances for that week
    if (weekStart) {
      const startDate = new Date(weekStart)
      const endDate = new Date(startDate)
      endDate.setDate(endDate.getDate() + 7)

      // Filter attendances for the week
      const schedulesWithAttendances = schedules.map(schedule => ({
        ...schedule,
        attendances: schedule.attendances.filter(attendance => {
          const attendanceDate = new Date(attendance.date)
          return attendanceDate >= startDate && attendanceDate < endDate
        })
      }))

      return NextResponse.json(schedulesWithAttendances)
    }

    return NextResponse.json(schedules)
  } catch (error) {
    console.error("Error fetching schedule:", error)
    return NextResponse.json(
      { error: "Error fetching schedule" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      classId,
      dayOfWeek,
      startTime,
      endTime,
      room
    } = body

    const schedule = await db.schedule.create({
      data: {
        classId,
        dayOfWeek,
        startTime,
        endTime,
        room: room || ""
      },
      include: {
        class: {
          include: {
            activity: true,
            teacher: {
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

    return NextResponse.json(schedule, { status: 201 })
  } catch (error) {
    console.error("Error creating schedule:", error)
    return NextResponse.json(
      { error: "Error creating schedule" },
      { status: 500 }
    )
  }
}