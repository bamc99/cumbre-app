"use client";

import { PostCard } from "@/components/feed/PostCard";
import { EventPromoCard } from "@/components/feed/EventPromoCard";
import { Button } from "@/components/ui/button";
import { Edit, Loader2 } from "lucide-react";

const CommunitiesPage = () => {
    return (
        <main className="max-w-md mx-auto px-0 sm:px-4 py-4 space-y-6 pb-24">
            {/* Feed Card 1: Hike Post */}
            <PostCard
                username="montanista_mx"
                userAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuC5CshN91wzCXOzqSIPUgxLOBAQczDZ3T9FFIzK3wDWfwZPErlMVorRLiDBMo-eErkAT5bqP88P0lwLVEbLxsvGC5XEnZXdQ5gT89jXqYcV2pDtxNQMjFLYJt8wDmpgN3L8tsIu04LoXm45GnJRYBgYpWK0TONC6tXIC61znCN94EwOyf7WRiyfxm8HRmYA3qVdbtiX4lzfqbA5KhhVXVbZjp2fxZJbSkpFkQDUo915-JIW6AicKmzNgwLbgpvz9mqcuQdbCZBuiig7"
                timeAgo="Hace 2 horas"
                imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuCOyNgwngsdjJUOxu_bD7_S1I6evpBGpZVB0XDL4T5Jei45EuCPxjttovGCSVI6VjQpRqeBXgbH7cV45V6KM_FuEhazBK0c3X_vgwq1RDWKo6wYREdeKDpwj_PySUsyYKul60gezeNDiXDvTlQ94NZUc7HI4sRPiHvqOiZKUYE89yobVW6SvdiN5h01P7CzeCTTa9eHqvFxXdZKNwjMNdlUCmeDwVmeLjf4wyc_4rMmkBqRhQUdIcY2nd46oInIn0rxqlxF9zBE0gFG"
                alt="Snowy mountain peaks with clouds"
                likesCount={1240}
                location="Ruta de los Portillos"
                date="12 Oct 2023"
                caption="Increíble vista hoy desde los portillos. El viento estaba fuerte en la cima pero valió la pena cada paso. La nieve está perfecta para principiantes con equipo."
                routeLink={{
                    title: "Ver en Wikiloc / AllTrails",
                    subtitle: "Ruta Base",
                    url: "#"
                }}
                commentCount={15}
            />

            {/* Feed Card 2: Event Promotion */}
            <EventPromoCard
                organizerName="senderismo_gdl"
                organizerAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDG-6bFb4Tm0leBeXvie1uJ3AkeFx22WyEwmyxOzCaeMuKTaqBuF_WhWB95-DTK3TCC3ki6Arby8GLYeqB0RLOev9uI5JtQgO360Gf7VFWZosR90S0F44YRdLrKhv-8t-plO7UsJOWqexQJO85VttnrorBINTZa7KfSqoJqb5au2yqX0ei43t7g6jCb2uqSu9KQs6F1Q2YiSJPOuKPsJefb0lysJct00kCgO9aZKJu_CY_u4S0F1wco0Pkp3a3wJMKqCTGHOz7WCWVb"
                imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuD5IlnhLMoDa2XFg-GTyZcwWE1jlmY5FXZkUOZkjYcrK1Bb9Ve7St7mfwqll-l9QlpQn5-rOVneAwPSr4-UlNq02avaD0YL9f8ImFea0hFjHTwV-Ip9X3Ix1MpRDDdq2xf3H4eiJVcnaSLm48-Vn6hRu0tOhGoVB_qzw3lFtDf2zKnubuBX6OVi_ArHDuBd5CXq7RgubHMkEWf_N0zd3nuh9-rQCRhXb8YkaD76aho5omr-luis6OLvCBPV9F_sKpSviXLHG7xaJOSd"
                alt="Sunlight filtering through a green forest path"
                eventName="Circuito Primavera"
                eventDate="Sábado, 28 Oct"
                eventLocation="Jalisco"
                description="¡Únete a nuestra caminata grupal mensual! Nivel intermedio, 15km de recorrido. Llevaremos guías y snacks."
            />

            {/* Feed Card 3: Another Hike */}
            <PostCard
                username="ana_explora"
                userAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuD1kxQKb4ZMaqpPVDBvMSfNbel3zSNibiorcLE2hmZRGZobpQpXO2s0l2wITsb2kfA8iE053SVvmjRxlut09SLKg7LGFCO6FCL_1KxVMM2rkZnO6c3DujfC8R35zpB6moNdOGpualbtMLfQyPV89bStcMuoYJ1l3p5IK9Dw2vrFDkTh1uKkA5ottFIn2OXSM6mtW70_7NHzBAU16MMsFncTzTsHGF9e2OABk5S9KpkWi37eutrpwacvGCkImNVUelJK1ZCudslWnyHn"
                timeAgo="Ayer"
                imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuDV4-R3tf-JHf42_LECbuV-Jr70nH75efjcmLuQT-Bw9rQ_Dfw2ucmGhhQq_Hxi72dd-vGoHAx2VXvojl3Ha25ME4ZK13pBvWFuuc5EJ6CuFYYrSejoFtRlZYjhcuYUV2IfDF31oRly6DlJLovEnpiNXEQcCiCl78HLb6MH5ht17eTLJiLUsJGaJTBGps_V3p_81_SyqJY2ahQiKZhXX8-aQdApdSYP2fNuBJo5S3R_Gij7nRmp3HIERsJV9DIw0y1MJHOtHKWLyBdo"
                alt="Foggy mountain trail with pine trees"
                likesCount={856}
                location="Desierto de los Leones"
                date="15 Oct 2023"
                caption="Escapada rápida de la ciudad. El clima estuvo increíblemente fresco y la neblina le dio un toque místico."
                routeLink={{
                    title: "Ver en Wikiloc / AllTrails",
                    subtitle: "Ruta Base",
                    url: "#"
                }}
            />

            {/* Loading Spinner */}
            <div className="flex justify-center py-4">
                <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
            </div>

            {/* Floating Action Button */}
            <Button
                className="fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-lg hover:scale-110 transition-transform z-50 p-0 bg-foreground text-background hover:bg-foreground/90"
            >
                <Edit className="h-6 w-6" />
            </Button>
        </main>
    );
};

export default CommunitiesPage;