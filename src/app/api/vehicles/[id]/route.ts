import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { isPublicStatus } from '@/lib/vehicleStatus'
import { parseVehicle, PRIVATE_VEHICLE_FIELDS } from '@/lib/publicVehicle'

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const vehicle = await prisma.vehicle.findFirst({
    where: { id, deletedAt: null },
    omit: PRIVATE_VEHICLE_FIELDS,
  })
  if (!vehicle || !isPublicStatus(vehicle.status)) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  return NextResponse.json(parseVehicle(vehicle))
}
