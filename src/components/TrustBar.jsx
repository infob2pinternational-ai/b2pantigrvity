import React from 'react';

const TrustBar = () => {
    // Using all uploaded customer logos
    const clients = [
        { id: 1, name: "Asset Homes", image: "/asset.png" },
        { id: 2, name: "Swiggy", image: "/swiggy.png" },
        { id: 3, name: "LIC", image: "/lic.webp" },
        { id: 4, name: "VSTAR", image: "/vstar.webp" },
        { id: 5, name: "KSFE", image: "/ksfe.png" },
        { id: 6, name: "Josco", image: "/josco.webp" },
        { id: 7, name: "Nesto Hypermarket", image: "/nesto.png" },
        { id: 8, name: "RBI", image: "/rbi.webp" },
        { id: 9, name: "Tata Motors", image: "/tata-motors.webp" },
        { id: 10, name: "Tata", image: "/tata.webp" },
        { id: 11, name: "Vasan", image: "/vasan.webp" },
        { id: 12, name: "Renault", image: "/renault.png" },
        { id: 13, name: "Tanishq", image: "/tanishq.webp" },
    ];

    return (
        <section className="bg-white border-b border-ink/10 py-10" id="trust">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <p className="text-sm font-medium text-ink/55 text-center lg:text-left">Brands that have advertised with us</p>
                <ul className="mt-6 grid grid-cols-4 lg:grid-cols-8 gap-x-8 gap-y-8 items-center">
                    {clients.filter((c) => !['Tata', 'Vasan', 'RBI', 'VSTAR', 'Josco'].includes(c.name)).map((client) => (
                        <li key={client.id} className="flex justify-center">
                            <img
                                src={client.image}
                                alt={`${client.name} logo`}
                                loading="lazy"
                                decoding="async"
                                width="120"
                                height="56"
                                title={client.name}
                                className="h-12 md:h-14 w-full max-w-[120px] object-contain mix-blend-multiply grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default TrustBar;
