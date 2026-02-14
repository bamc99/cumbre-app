"use client";

import { EventCard, Difficulty } from "@/components/events/EventCard";

const EventsPage = () => {
    const events = [
        {
            title: "Amanecer en el Nevado",
            difficulty: "Difícil" as Difficulty,
            hostName: "Juan P.",
            hostAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFpV44-ENSZ7yYcLirrHwunL7mU5e9ma-VXgKWnphZubek5_E0YBPpffuy5BoEKS0FFUQfc_z_K84qURIcwa6E26Qb92Bbj2m_UPoDAXdLb0i-PXtpVkOM4DndghMhmL9qckJr3bhyIHRpjqbpgTHU-RaJ1KdmoVeboPAOucVowCtv9X9w5RYrdNY_vui0lFY-FUjFJuUrkcr77ydQefErT3cwU5oUNxW03bKtoIsLZx5LjXG3WsYxhfpOgS2xPAG4UD0Jl9NRLzbf",
            imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgiIA4wW6TY8e4G5d9hIf-JiSgWn57jCsbuhHvPF4VnoclYlWt4FexdowhBi08zs8aWRYGU9rIL6it6J2OL9EzyfcIpg8iT1lukWkjBJ8qozELtrdqExdGgLOwJqReoaxluZvJCFcMomLQWEdgj-NFEYh6yfQ0nTBLG5V2bNrN416o5AajI7DkwkP-j4fHozYkXGK16dfgjCwiVNdsFpFkkmWcAF7CSYkIE8VCHbztAdsFI55AhNJChDulWUjadPfWY2ecWxi7DqQy",
            alt: "Nevado de Toluca Landscape",
            date: "Sab, 15 Oct",
            time: "4:00 AM",
            location: "Nevado de Toluca, EdoMex",
            spotsLabel: "3 lugares",
            isWaitlist: false
        },
        {
            title: "Desierto de los Leones",
            difficulty: "Fácil" as Difficulty,
            hostName: "Sofia M.",
            hostAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1qihRvQhYMm3Zk-DZf-bYmWEEdLCPt-AzlBA5JepDH4QbkgWvIznCw2hfg8BfCA-9RbO-8JGOvNsrWKxoHd3e4uXDHk-3I3ZoF5A5fi2j39YE31RRugbSg8VXnzQDJGVPh9z2tmgMM8TGb5Wiho4RLFPGTNCevQ9ZCAw7943rElqnnTjh_L5sN28f9SjMOINK33NX-OacPPHgYDe9gTQ8QsRabResCzQdiwDR4DsuYq0Mxkn2VkrrHL534zX3Ip6XdihVQkCXA4Li",
            imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-jEwKFmhrcK-1OaUi4l8lJgHq5Z_g5VdQPHAO5EPOswEHS7gqIYWL20jkaCvdCCGsOS5Db47X_y0-sqorYWGB4uo2EYqRSgTtr3cJlfdUwZsUuaAzb_TfqBVTddUC1vpysl4_wUteIX70mWnuvzkUM6hmGvtT8est1zhIk9cHxBIz7cn9PJmYsiR0zRD-zEsoWgAnMbyRiA0ygOXCllR9WGWgMkUj6TteMjXXHBIhb_CgHDd-_ev4VwZOPGlZM13AIiwwTd6ENEUr",
            alt: "Desierto de los Leones Forest",
            date: "Dom, 16 Oct",
            time: "8:30 AM",
            location: "Cuajimalpa, CDMX",
            spotsLabel: "12 lugares",
            isWaitlist: false
        },
        {
            title: "Ruta de los Volcanes",
            difficulty: "Medio" as Difficulty,
            hostName: "Club Alpino",
            hostAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqVnYPawpkKSl3dBFWkmTxoFgQurk-_zoxo7shJEOs2QD1m0MsflgfczfdvzIIeG7oZ0bkrjSPt2jJj-BkQ1VSrqAAp9LvTwEcpXKKdlbEwa3-rSg7Ssn8JyCYEoVfPAL3Yr9raw1-XXSqG3YPSWUCQI4s0L_7WXZeW2tvlxHMXVN3D5bGUtZi59H3VtvL1Cq4xIMMmPtzMi261IKRnZvJukA03HOe1TW10b7nQJMlT5dIeuZeUbs4BoAnJA2SNF9_3a-EJCyT3zpJ",
            imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuAC5JZOLSeuE7MpzYbxDNaMyPMHBX-UnEI6B_vX363GWFr7ws-S90KllVi0icWwS14zTukFKLkrfNyHPWPaDEODtuIoD0x5i90rhLNp7DlqfZ9qyGwffAPGqygx8v-IKIJpA5yYA3jVKT64wz39-JeJ2jTsJKpe5xvmI6jMj7H2j4cOPvXLmQ8jTpr9q34FW-RZufxo4Hn_K5aCriaOqOrTGgjL5W2-EaicZiUpWidLzp-2P8aO0DCSs8DGFguVD0hXNN3ePFpYJs9W",
            alt: "Iztaccihuatl Hike",
            date: "Sab, 22 Oct",
            time: "6:00 AM",
            location: "Paso de Cortés, Pue",
            spotsLabel: "Lleno",
            isWaitlist: true
        }
    ];

    return (
        <main className="flex-1 px-4 py-6 space-y-6 overflow-y-auto no-scrollbar pb-24">
            {events.map((event, index) => (
                <EventCard key={index} {...event} />
            ))}
        </main>
    );
};

export default EventsPage;