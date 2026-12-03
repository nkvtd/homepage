export interface ProjectData {
    id: string;
    name: string;
    description: string;
    techStack: string[];
    links: {
        live?: string;
        code?: string;
    };
}

export interface PortfolioData {
    personal: {
        displayName: string;
        fullName: string;
        titles: string[];
        location: {
            city: string;
            country: string;
            coordinates: { lat: string; lng: string };
            timezone: string;
        };
        socials: Array<{
            name: string;
            url: string;
            icon: string;
        }>;
    };
    technologies: string[];
    focusAreas: string[];
    projects: ProjectData[];
}

const portfolio: PortfolioData = {
    personal: {
        displayName: "NKVTD",
        fullName: "TOME GJORGIEV",
        titles: [
            "B.Sc. in Software Engineering and Information Technologies @ FCSE",
        ],
        location: {
            city: "SKOPJE",
            country: "MK",
            coordinates: { lat: "41.9965° N", lng: "21.4314° E" },
            timezone: "Europe/Skopje",
        },
        socials: [
            {
                name: "GitHub",
                url: "https://github.com/nkvtd",
                icon: "LogoGithub",
            },
            {
                name: "Discord",
                url: "https://discord.com/users/357221068823330816",
                icon: "LogoDiscord",
            },
            {
                name: "Email",
                url: "mailto:gjorgievtome@outlook.com",
                icon: "Mail",
            },
            {
                name: "LinkedIn",
                url: "https://www.linkedin.com/in/tome-gjorgiev-988812274/",
                icon: "LogoLinkedin",
            },
            {
                name: "Steam",
                url: "https://steamcommunity.com/id/nvkvd",
                icon: "LogoSteam",
            },
        ],
    },
    technologies: [
        "NODEJS",
        "HONO",
        "SPRING BOOT",
        "ASP.NET",
        "VIKE",
        "POSTGRESQL",
        "POSTGIS",
        "REACT",
        "VUE 3",
        "TAILWINDCSS",
        "GIT",
        "DOCKER",
        "KUBERNETES",
        "CLOUDFLARE TUNNELS",
    ],
    focusAreas: [
        "FULL-STACK DEVELOPMENT",
        "INFRASTRUCTURE AUTOMATION & DEVOPS",
        "RELATIONAL DATABASES & OBJECT-ORIENTED DESIGN",
        "GEOGRAPHIC INFORMATION SYSTEMS",
    ],
    projects: [
        {
            id: "ekonstat",
            name: "EkonStat",
            description:
                "Tools and utilities for collecting online-available economic and financial data in Macedonia",
            techStack: [
                "NODEJS",
                "POSTGRES",
                "DOCKER",
                "KUBERNETES",
                "CLOUDFLARE TUNNELS",
                "HONO",
                "DRIZZLE",
                "VIKE",
                "VUE 3",
                "TAILWIND CSS",
            ],
            links: {
                live: "https://ekonstat.nkvtd.com/",
                code: "https://github.com/nkvtd/EkonStat-Core",
            },
        },
        {
            id: "glb",
            name: "glb",
            description:
                "Automated civic data aggregator and geospatial API for Macedonia",
            techStack: [
                "NODEJS",
                "HONO",
                "DRIZZLE",
                "POSTGIS",
                "DOCKER",
                "CLOUDFLARE TUNNELS",
            ],
            links: {
                live: "https://glb.mk",
                code: "https://github.com/nkvtd/glb",
            },
        },
        {
            id: "lazhni-vesti",
            name: "Lazhni Vesti?",
            description:
                "Wordle-style web game for decoding bizarre Macedonian news headlines, with debriefs, speed contests, and an automated AI editorial pipeline.",
            techStack: [
                "TYPESCRIPT",
                "VUE 3",
                "VIKE",
                "HONO",
                "TELEFUNC",
                "DRIZZLE",
                "POSTGRESQL",
                "BETTER AUTH",
                "TAILWIND CSS",
                "DOCKER",
                "CLOUDFLARE TUNNELS",
            ],
            links: {
                live: "https://lv.nkvtd.com",
                code: "https://github.com/nkvtd/lazhni-vesti",
            },
        },
        {
            id: "pc-forge",
            name: "pc-forge",
            description:
                "Web application for creating computer builds with different components and compatibility matrices",
            techStack: [
                "NODEJS",
                "POSTGRES",
                "DOCKER",
                "VIKE",
                "HONO",
                "TELEFUNC RPC",
                "DRIZZLE",
                "REACT",
                "MATERIAL UI",
            ],
            links: { code: "https://github.com/nkvtd/pc-forge" },
        },
        {
            id: "homepage",
            name: "Homepage",
            description: "The very website you are currently on!",
            techStack: [
                "NODEJS",
                "VIKE",
                "VUE 3",
                "TAILWIND CSS",
                "DOCKER",
                "CLOUDFLARE TUNNELS",
            ],
            links: { code: "https://github.com/nkvtd/homepage" },
        },
    ],
};

export function usePortfolio(): PortfolioData {
    return portfolio;
}
