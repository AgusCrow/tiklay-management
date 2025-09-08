import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const payment = await db.payment.findUnique({
      where: { id: params.id },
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

    if (!payment) {
      return NextResponse.json(
        { error: "Payment not found" },
        { status: 404 }
      )
    }

    // Get medical service fee for calculation
    const settings = await db.settings.findFirst()
    const medicalServiceFee = settings?.medicalServiceFee || 0
    
    // Calculate payment breakdown
    const baseAmount = payment.amount - medicalServiceFee
    const teacherShare = baseAmount * 0.65
    const spaceShare = baseAmount * 0.35 + medicalServiceFee

    const paymentWithDetails = {
      ...payment,
      medicalServiceFee,
      baseAmount,
      teacherShare,
      spaceShare
    }

    return NextResponse.json(paymentWithDetails)
  } catch (error) {
    console.error("Error fetching payment:", error)
    return NextResponse.json(
      { error: "Error fetching payment" },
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
      status,
      method,
      paidAt,
      description,
      dueDate
    } = body

    const payment = await db.payment.update({
      where: { id: params.id },
      data: {
        status,
        method,
        paidAt: paidAt ? new Date(paidAt) : null,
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

    return NextResponse.json(payment)
  } catch (error) {
    console.error("Error updating payment:", error)
    return NextResponse.json(
      { error: "Error updating payment" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.payment.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: "Payment deleted successfully" })
  } catch (error) {
    console.error("Error deleting payment:", error)
    return NextResponse.json(
      { error: "Error deleting payment" },
      { status: 500 }
    )
  }
}