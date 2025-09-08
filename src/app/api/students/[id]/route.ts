import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const student = await db.student.findUnique({
      where: { id: params.id },
      include: {
        user: {
          select: {
            email: true,
            role: true
          }
        },
        enrollments: {
          include: {
            class: {
              include: {
                activity: true,
                teacher: {
                  include: {
                    user: {
                      select: {
                        name: true
                      }
                    }
                  }
                }
              }
            }
          }
        },
        payments: {
          orderBy: {
            createdAt: "desc"
          }
        },
        attendances: {
          include: {
            class: {
              select: {
                name: true
              }
            },
            schedule: {
              select: {
                startTime: true,
                endTime: true,
                dayOfWeek: true
              }
            }
          },
          orderBy: {
            date: "desc"
          }
        },
        eventTickets: {
          include: {
            event: {
              select: {
                title: true,
                startDate: true,
                endDate: true
              }
            }
          }
        }
      }
    })

    if (!student) {
      return NextResponse.json(
        { error: "Student not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(student)
  } catch (error) {
    console.error("Error fetching student:", error)
    return NextResponse.json(
      { error: "Error fetching student" },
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
      firstName,
      lastName,
      phone,
      emergencyContact,
      emergencyPhone,
      healthNotes
    } = body

    const student = await db.student.update({
      where: { id: params.id },
      data: {
        firstName,
        lastName,
        phone,
        emergencyContact,
        emergencyPhone,
        healthNotes
      },
      include: {
        user: {
          select: {
            email: true,
            role: true
          }
        }
      }
    })

    return NextResponse.json(student)
  } catch (error) {
    console.error("Error updating student:", error)
    return NextResponse.json(
      { error: "Error updating student" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // First, get the student to delete the associated user
    const student = await db.student.findUnique({
      where: { id: params.id },
      select: { userId: true }
    })

    if (!student) {
      return NextResponse.json(
        { error: "Student not found" },
        { status: 404 }
      )
    }

    // Delete student (this will cascade delete enrollments, payments, etc.)
    await db.student.delete({
      where: { id: params.id }
    })

    // Delete the associated user
    await db.user.delete({
      where: { id: student.userId }
    })

    return NextResponse.json({ message: "Student deleted successfully" })
  } catch (error) {
    console.error("Error deleting student:", error)
    return NextResponse.json(
      { error: "Error deleting student" },
      { status: 500 }
    )
  }
}