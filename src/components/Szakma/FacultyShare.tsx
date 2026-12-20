import React from "react";
import { MessageCircle, Users, DoorOpen, Lightbulb } from "lucide-react";

const green = "#55a867"; // Rajk-ish green

const Point: React.FC<{
    Icon: React.ElementType;
    title: string;
    text: string;
}> = ({ Icon, title, text }) => (
    <div className="flex flex-col items-center gap-4 text-center">
        <div
            className="flex size-28 items-center justify-center rounded-full bg-zold"
        >
            <Icon className="size-12 text-white" />
        </div>
        <div className="space-y-1">
            <div className="text-xl font-semibold text-slate-800">{title}</div>
            <div className="text-slate-600">{text}</div>
        </div>
    </div>
);

export default function SzakmaSection({
                                          title = "SZAKMA",
                                          subtitle = "A szakmaiság meghatározó pillére a Rajk Szakkollégium nevelési modelljének.",
                                          description =
                                          "A kollégiumon belüli szakmai munka színesíti, kiegészíti és mélyíti az egyetemen megszerzett tudást.",
                                      }: {
    title?: string;
    subtitle?: string;
    description?: string;
}) {
    return (
        <section className="mx-auto max-w-6xl px-4 py-16">
            {/* Header */}
            <div className="mb-10 flex flex-col items-center">
                <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">{title}</h2>
                <div className="mt-2 h-1 w-16 rounded-full" style={{ backgroundColor: green }} />
            </div>

            <div className="mb-12 space-y-2 text-center">
                <p className="text-lg font-semibold text-slate-800">{subtitle}</p>
                <p className="mx-auto max-w-2xl text-slate-600">{description}</p>
            </div>

            {/* Points in one row */}
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                <Point
                    Icon={Users}
                    title="Kis létszámú, 4–8 fős kurzusok"
                    text="Személyre szabott figyelem, aktív részvétel."
                />
                <Point
                    Icon={DoorOpen}
                    title="Látókör tágítás, kitekintés"
                    text="Külsős előadók, szakmai programok."
                />
                <Point
                    Icon={MessageCircle}
                    title="Szakmai viták, beszélgetések"
                    text="Kritikus gondolkodás, közösségi tanulás."
                />
                <Point
                    Icon={Lightbulb}
                    title="Közös TDK-k, publikációk, versenyek"
                    text="Eredményorientált közös munka."
                />
            </div>
        </section>
    );
}
