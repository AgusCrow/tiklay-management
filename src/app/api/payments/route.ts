import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get("studentId")
    const status = searchParams.get("status")
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")
    
    let whereClause: any = {}
    
    if (studentId) {
      whereClause.studentId = studentId
    }
    
    if (status) {
      whereClause.status = status
    }
    
    if (startDate && endDate) {
      whereClause.dueDate = {
        gte: new Date(startDate),
        lte: new Date(endDate)
      }
    }

    const payments = await db.payment.findMany({
      where: whereClause,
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
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(payments)
  } catch (error) {
    console.error("Error fetching payments:", error)
    return NextResponse.json(
      { error: "Error fetching payments" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      studentId,
      userId,
      baseAmount,
      method,
      description,
      dueDate
    } = body

    // Get medical service fee from settings
    const settings = await db.settings.findFirst()
    const medicalServiceFee = settings?.medicalServiceFee || 0

    // Calculate payment split
    const total = baseAmount + medicalServiceFee
    const teacherShare = (total - medicalServiceFee) * 0.65
    const spaceShare = (total - medicalServiceFee) * 0.35 + medicalServiceFee

    // Create payment
    const payment = await db.payment.create({
      data: {
        studentId,
        userId,
        amount: total,
        status: "PENDING",
        method,
        description,
        dueDate: dueDate ? new Date(dueDate) : null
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
        }
      }
    })

    // Return payment with calculation details
    const paymentWithDetails = {
      ...payment,
      medicalServiceFee,
      baseAmount,
      teacherShare,
      spaceShare
    }

    return NextResponse.json(paymentWithDetails, { status: 201 })
  } catch (error) {
    console.error("Error creating payment:", error)
    return NextResponse.json(
      { error: "Error creating payment" },
      { status: 500 }
    )
  }
}