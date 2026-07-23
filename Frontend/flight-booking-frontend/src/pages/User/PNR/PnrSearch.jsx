    import { useState } from "react";
    import { useNavigate } from "react-router-dom";
    import Navbar from "../../../components/Navbar";
    import { getTicketByPnr } from "../../../api/ticketApi";
import { toast } from "sonner";

    function PnrSearch() {
    const [pnr, setPnr] = useState("");
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSearch = async () => {
        if (!pnr.trim()) return;

        try {
        setLoading(true);

        const data = await getTicketByPnr(pnr);
            console.log("PNR Response:", data);
        setTicket(data);
        } catch (error) {
        console.error(error);
        toast.error("PNR Not Found");
        setTicket(null);
        } finally {
        setLoading(false);
        }
    };

    return (
        <>
        <Navbar />

        <div className="min-h-screen bg-[#F8F7FC] p-6">

            <div className="max-w-4xl mx-auto">

            <div className="bg-white rounded-3xl shadow-xl p-8">

                <h1 className="text-4xl font-bold text-center text-[#7E57C2]">
                Track Ticket
                </h1>

                <p className="text-center text-gray-500 mt-2">
                Search your booking using PNR
                </p>

                <div className="flex gap-4 mt-8">

                <input
                    type="text"
                    value={pnr}
                    onChange={(e) =>
                    setPnr(e.target.value)
                    }
                    placeholder="Enter PNR Number"
                    className="
                    flex-1
                    border
                    rounded-xl
                    px-4
                    py-3
                    "
                />

                <button
                    onClick={handleSearch}
                    className="
                    bg-[#7E57C2]
                    text-white
                    px-6
                    rounded-xl
                    "
                >
                    Search
                </button>

                </div>

                {loading && (
                <p className="mt-6">
                    Searching...
                </p>
                )}

                {ticket && (

                <div className="mt-8 border rounded-2xl p-6">

                    <h2 className="text-2xl font-bold">
                    Ticket Found
                    </h2>
                    {/* <pre className="mt-4 bg-gray-100 p-4 rounded text-sm overflow-auto">
  {JSON.stringify(ticket, null, 2)}
</pre> */}

                    <div className="mt-4 space-y-2">

                    <p>
                        <b>PNR:</b>{" "}
                        {ticket.pnrNumber}
                    </p>

                    <p>
                        <b>Flight:</b>{" "}
                        {ticket.flightNumber}
                    </p>

                    <p>
                        <b>Route:</b>{" "}
                        {ticket.sourceCity}
                        {" → "}
                        {ticket.destinationCity}
                    </p>

                    <p>
                        <b>Status:</b>{" "}
                        {ticket.ticketStatus}
                    </p>

                    </div>

                    <button
                    onClick={() =>
                        navigate(
                        `/ticket/${ticket.bookingId}`
                        )
                    }
                    className="
                        mt-6
                        bg-green-600
                        text-white
                        px-6
                        py-3
                        rounded-xl
                    "
                    >
                    View Ticket
                    </button>

                </div>

                )}

            </div>

            </div>

        </div>
        </>
    );
    }

    export default PnrSearch;