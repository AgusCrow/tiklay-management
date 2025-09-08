import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    let settings = await db.settings.findFirst()
    
    // If no settings exist, create default settings
    if (!settings) {
      settings = await db.settings.create({
        data: {
          medicalServiceFee: 1000,
          currency: "ARS",
          language: "es",
          timezone: "America/Argentina/Buenos_Aires"
        }
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error("Error fetching settings:", error)
    return NextResponse.json(
      { error: "Error fetching settings" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      medicalServiceFee,
      currency,
      language,
      timezone,
      businessName,
      businessAddress,
      businessPhone,
      businessEmail
    } = body

    let settings = await db.settings.findFirst()

    if (settings) {
      // Update existing settings
      settings = await db.settings.update({
        where: { id: settings.id },
        data: {
          medicalServiceFee,
          currency,
          language,
          timezone,
          businessName,
          businessAddress,
          businessPhone,
          businessEmail
        }
      })
    } else {
      // Create new settings
      settings = await db.settings.create({
        data: {
          medicalServiceFee,
          currency,
          language,
          timezone,
          businessName,
          businessAddress,
          businessPhone,
          businessEmail
        }
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error("Error updating settings:", error)
    return NextResponse.json(
      { error: "Error updating settings" },
      { status: 500 }
    )
  }
}