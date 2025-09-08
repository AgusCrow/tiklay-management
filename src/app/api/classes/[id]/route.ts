import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const classItem = await db.class.findUnique({
      where: { id: params.id },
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
      }
    })

    if (!classItem) {
      return NextResponse.json(
        { error: "Class not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(classItem)
  } catch (error) {
    console.error("Error fetching class:", error)
    return NextResponse.json(
      { error: "Error fetching class" },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const {
      name,
      activityId,
      teacherId,
      maxStudents,
      basePrice,
      isActive,
      schedules
    } = body

    // Update class
    const updatedClass = await db.class.update({
      where: { id: params.id },
      data: {
        name,
        activityId,
        teacherId,
        maxStudents,
        basePrice,
        isActive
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

    // Update schedules if provided
    if (schedules) {
      // Delete existing schedules
      await db.schedule.deleteMany({
        where: { classId: params.id }
      })

      // Create new schedules
      if (schedules.length > 0) {
        await db.schedule.createMany({
          data: schedules.map((schedule: any) => ({
            classId: params.id,
            dayOfWeek: schedule.dayOfWeek,
            startTime: schedule.startTime,
            endTime: schedule.endTime,
            room: schedule.room || ""
          }))
        })
      }
    }

    // Fetch the complete updated class
    const completeClass = await db.class.findUnique({
      where: { id: params.id },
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

    return NextResponse.json(completeClass)
  } catch (error) {
    console.error("Error updating class:", error)
    return NextResponse.json(
      { error: "Error updating class" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Delete associated schedules first
    await db.schedule.deleteMany({
      where: { classId: params.id }
    })

    // Delete associated enrollments
    await db.enrollment.deleteMany({
      where: { classId: params.id }
    })

    // Delete associated attendances
    await db.attendance.deleteMany({
      where: { classId: params.id }
    })

    // Delete the class
    await db.class.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: "Class deleted successfully" })
  } catch (error) {
    console.error("Error deleting class:", error)
    return NextResponse.json(
      { error: "Error deleting class" },
      { status: 500 }
    )
  }
}