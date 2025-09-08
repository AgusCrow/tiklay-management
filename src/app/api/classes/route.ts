import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")
    const activityId = searchParams.get("activityId")
    const teacherId = searchParams.get("teacherId")
    
    let whereClause: any = {}
    
    if (search) {
      whereClause.OR = [
        {
          name: {
            contains: search,
            mode: "insensitive"
          }
        },
        {
          activity: {
            name: {
              contains: search,
              mode: "insensitive"
            }
          }
        },
        {
          teacher: {
            firstName: {
              contains: search,
              mode: "insensitive"
            }
          }
        },
        {
          teacher: {
            lastName: {
              contains: search,
              mode: "insensitive"
            }
          }
        }
      ]
    }
    
    if (activityId) {
      whereClause.activityId = activityId
    }
    
    if (teacherId) {
      whereClause.teacherId = teacherId
    }

    const classes = await db.class.findMany({
      where: whereClause,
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
        schedules: {
          orderBy: {
            dayOfWeek: 'asc'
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
        },
        _count: {
          select: {
            enrollments: true,
            schedules: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(classes)
  } catch (error) {
    console.error("Error fetching classes:", error)
    return NextResponse.json(
      { error: "Error fetching classes" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      activityId,
      teacherId,
      maxStudents,
      basePrice,
      schedules
    } = body

    // Create class
    const newClass = await db.class.create({
      data: {
        name,
        activityId,
        teacherId,
        maxStudents: maxStudents || 20,
        basePrice: basePrice || 0
      },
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
    })

    // Create schedules if provided
    if (schedules && schedules.length > 0) {
      await db.schedule.createMany({
        data: schedules.map((schedule: any) => ({
          classId: newClass.id,
          dayOfWeek: schedule.dayOfWeek,
          startTime: schedule.startTime,
          endTime: schedule.endTime,
          room: schedule.room || ""
        }))
      })
    }

    // Fetch the complete class with schedules
    const completeClass = await db.class.findUnique({
      where: { id: newClass.id },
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
        schedules: {
          orderBy: {
            dayOfWeek: 'asc'
          }
        }
      }
    })

    return NextResponse.json(completeClass, { status: 201 })
  } catch (error) {
    console.error("Error creating class:", error)
    return NextResponse.json(
      { error: "Error creating class" },
      { status: 500 }
    )
  }
}