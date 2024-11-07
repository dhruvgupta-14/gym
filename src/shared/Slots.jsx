import React from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from '@/components/ui/button'

const Slots = () => {
  return (
    <div className="w-full overflow-x-auto px-4 py-4 " >
    <div className="flex justify-between items-center min-w-[300px] px-6 py-4">
      <Table className="w-full min-w-[600px]">
        <TableCaption>A list of Slots.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Slot</TableHead>
            <TableHead>Seats Available</TableHead>
            <TableHead>Booking Status</TableHead>
            <TableHead className="text-right">Confirmation</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">6-6.40 am</TableCell>
            <TableCell>23</TableCell>
            <TableCell>
              <Button className="bg-green-500 hover:bg-green-700 text-sm px-2 py-1">
                Book Now
              </Button>
            </TableCell>
            <TableCell className="text-right text-green-500">Y</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">7-7.40 am</TableCell>
            <TableCell>0</TableCell>
            <TableCell>
              <Button className="bg-red-500 hover:bg-red-700 text-sm px-2 py-1">
                Not Available
              </Button>
            </TableCell>
            <TableCell className="text-right text-red-500">N</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">6-6.40 am</TableCell>
            <TableCell>23</TableCell>
            <TableCell>
              <Button className="bg-green-500 hover:bg-green-700 text-sm px-2 py-1">
                Book Now
              </Button>
            </TableCell>
            <TableCell className="text-right text-green-500">Y</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">6-6.40 am</TableCell>
            <TableCell>23</TableCell>
            <TableCell>
              <Button className="bg-green-500 hover:bg-green-700 text-sm px-2 py-1">
                Book Now
              </Button>
            </TableCell>
            <TableCell className="text-right text-green-500">Y</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </div>
  
  )
}

export default Slots