import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")
    
    let students
    if (search) {
      students = await db.student.findMany({
        where: {
          OR: [
            {
              firstName: {
                contains: search,
                mode: "insensitive"
              }
            },
            {
              lastName: {
                contains: search,
                mode: "insensitive"
              }
            },
            {
              user: {
                email: {
                  contains: search,
                  mode: "insensitive"
                }
              }
            }
          ]
        },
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
                select: {
                  name: true,
                  activity: {
                    select: {
                      name: true
                    }
                  }
                }
              }
            }
          },
          payments: {
            orderBy: {
              createdAt: "desc"
            },
            take: 1
          }
        }
      })
    } else {
      students = await db.student.findMany({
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
                select: {
                  name: true,
                  activity: {
                    select: {
                      name: true
                    }
                  }
                }
              }
            }
          },
          payments: {
            orderBy: {
              createdAt: "desc"
            },
            take: 1
          }
        }
      })
    }

    return NextResponse.json(students)
  } catch (error) {
    console.error("Error fetching students:", error)
    return NextResponse.json(
      { error: "Error fetching students" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      firstName,
      lastName,
      email,
      phone,
      emergencyContact,
      emergencyPhone,
      healthNotes
    } = body

    // Create user first
    const user = await db.user.create({
      data: {
        email,
        name: `${firstName} ${lastName}`,
        role: "STUDENT"
      }
    })

    // Create student profile
    const student = await db.student.create({
      data: {
        userId: user.id,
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

    return NextResponse.json(student, { status: 201 })
  } catch (error) {
    console.error("Error creating student:", error)
    return NextResponse.json(
      { error: "Error creating student" },
      { status: 500 }
    )
  }
}