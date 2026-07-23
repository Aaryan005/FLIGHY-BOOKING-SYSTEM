import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../../../components/Navbar";

import { getTicketByBooking } from "../../../api/ticketApi";

import { FaPlane, FaTicketAlt, FaPrint } from "react-icons/fa";

import { downloadTicketPdf } from "../../../api/ticketApi";

function Ticket() {
  const { bookingId } = useParams();

  const [ticket, setTicket] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTicket = async () => {
      try {
        const data = await getTicketByBooking(bookingId);

        setTicket(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadTicket();
  }, [bookingId]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen flex justify-center items-center">
          <h2 className="text-3xl font-bold">Loading Ticket...</h2>
        </div>
      </>
    );
  }

  if (!ticket) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen flex justify-center items-center">
          <h2 className="text-3xl font-bold">Ticket Not Found</h2>
        </div>
      </>
    );
  }

  const handleDownloadPdf = async () => {
    try {
      const blob = await downloadTicketPdf(bookingId);

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download = `SkyWay-Ticket-${bookingId}.pdf`;

      document.body.appendChild(link);

      link.click();

      link.remove();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F8F7FC]">
        {/* Hero */}

        <div
          className="
            bg-gradient-to-r
            from-[#7E57C2]
            via-[#6C4BC4]
            to-[#5E35B1]
            text-white
            py-16
          "
        >
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl font-bold flex items-center gap-3">
              <FaTicketAlt />
              E-Ticket
            </h1>

            <p
              className="
    mt-4
    text-xl
    text-white/90
  "
            >
              Your confirmed electronic ticket
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto p-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Header */}

            <div
              className="
    bg-gradient-to-r
    from-[#7E57C2]
    via-[#6C4BC4]
    to-[#5E35B1]
    text-white
    p-8
  "
            >
              <div className="flex justify-between items-center">
              <div>

  <div
    className="
      inline-block
      px-3
      py-1
      rounded-full
      bg-white/20
      text-sm
      mb-3
    "
  >
    E-TICKET
  </div>

  <h2 className="text-3xl font-bold">
    SKYWAY AIRLINES
  </h2>

  <p className="mt-2 text-white/80">
    Confirmed Reservation
  </p>

</div>

                <FaPlane size={40} />
              </div>
            </div>

            {/* Ticket Body */}

            <div className="p-8">
              {/* Top Info */}

              <div className="grid md:grid-cols-3 gap-6">
                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <p className="text-gray-500">PNR Number</p>

                  <p
                    className="
    font-bold
    text-2xl
    text-[#7E57C2]
  "
                  >
                    {ticket.pnrNumber}
                  </p>
                </div>

                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <p className="text-gray-500">Ticket ID</p>

                  <p className="font-bold text-xl">{ticket.ticketId}</p>
                </div>

                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <p className="text-gray-500">Booking ID</p>

                  <p className="font-bold text-xl">{ticket.bookingId}</p>
                </div>

                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <div className="md:col-span-3">
                    <p className="text-gray-500">Passengers</p>

                    <div className="space-y-2 mt-2">
                      {ticket.passengers?.map((passenger, index) => (
                        <div
                          key={index}
                          className="
  bg-[#F8F4FF]
  p-4
  rounded-2xl
  border
  border-[#E9E5F5]
"
                        >
                          <p className="font-semibold">
                            {passenger.passengerName}
                          </p>

                          <p className="text-sm text-gray-600">
                            Seat : {passenger.seatNumber}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <hr className="my-8" />

              {/* Route */}

              <div className="grid md:grid-cols-3 gap-8 items-center text-center">
                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <p className="text-gray-500">From</p>

                  <h3 className="text-3xl font-bold">{ticket.sourceCity}</h3>
                </div>

                <div
                  className="
    flex
    flex-col
    items-center
    justify-center
  "
                >
                  <div className="h-[2px] w-20 bg-[#7E57C2]" />

                  <FaPlane
                    size={24}
                    className="
      text-[#7E57C2]
      my-3
    "
                  />

                  <div className="h-[2px] w-20 bg-[#7E57C2]" />
                </div>

                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <p className="text-gray-500">To</p>

                  <h3 className="text-3xl font-bold">
                    {ticket.destinationCity}
                  </h3>
                </div>
              </div>

              <hr className="my-8" />

              {/* Journey Details */}

              <div className="grid md:grid-cols-3 gap-6">
                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <p className="text-gray-500">Flight Number</p>

                  <p className="font-bold">{ticket.flightNumber}</p>
                </div>

                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <p className="text-gray-500">Journey Date</p>

                  <p className="font-bold">{ticket.flightDate}</p>
                </div>

                <div
                  className="
    bg-[#FCFAFF]
    p-4
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                >
                  <p className="text-gray-500">Issue Date</p>

                  <p className="font-bold">
                    {new Date(ticket.issueDate).toLocaleString()}
                  </p>
                </div>
              </div>

              <hr className="my-8" />

              {/* Fare & Status */}

              <div className="grid md:grid-cols-2 gap-6">
                <div
                  className="
    bg-[#F8F4FF]
    border
    border-[#E9E5F5]
    p-4
    rounded-2xl
    flex
    justify-between
    items-center
  "
                >
                  <div>
                    <p className="text-gray-500">Total Fare</p>
                  </div>

                  <p className="text-3xl font-bold text-[#7E57C2]">
                    ₹{ticket.totalFare}
                  </p>
                </div>
                <div
                  className="
    bg-[#FCFAFF]
    border
    border-[#E9E5F5]
    p-4
    rounded-2xl
    flex
    justify-between
    items-center
  "
                >
                  <div>
                    <p className="text-gray-500">Ticket Status</p>
                  </div>

                  <span
                    className={`
      px-4
      py-2
      rounded-full
      font-semibold
      ${
        ticket.ticketStatus === "CANCELLED"
          ? "bg-red-100 text-red-600"
          : "bg-green-100 text-green-600"
      }
    `}
                  >
                    {ticket.ticketStatus}
                  </span>
                </div>
              </div>

              {/* Print Button */}

              <div className="grid md:grid-cols-2 gap-4 mt-10">
                <button
                  onClick={handlePrint}
                  className="
      py-4
      rounded-2xl
      bg-[#7E57C2]
      hover:bg-[#5E35B1]
      text-white
      font-semibold
      flex
      items-center
      justify-center
      gap-2
    "
                >
                  <FaPrint />
                  Print Ticket
                </button>

                <button
                  onClick={handleDownloadPdf}
                  className="
      py-4
      rounded-2xl
      bg-green-600
      hover:bg-green-700
      text-white
      font-semibold
    "
                >
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Ticket;
