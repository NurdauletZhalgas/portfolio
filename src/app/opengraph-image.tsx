import { ImageResponse } from "next/og";

export const alt = "Zhalgas Nurdaulet — Portfolio & Resume";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const stack = [
    "Claude Code",
    "Codex",
    "Python",
    "SQL",
    "Next.js",
    "TypeScript",
    "Docker",
    "Git",
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090A0F",
          padding: "64px 72px",
          color: "#F4F4F5",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Subtle top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(90deg, #F97316 0%, #FB923C 55%, #14B8A6 100%)",
          }}
        />

        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                backgroundColor: "rgba(249, 115, 22, 0.14)",
                border: "2px solid rgba(249, 115, 22, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FB923C",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              ZN
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                fontSize: 18,
                color: "#E4E4E7",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: "#2DD4BF",
                }}
              />
              Open to Internship & Work · Astana
            </div>
          </div>

          <div
            style={{
              fontSize: 20,
              color: "#A1A1AA",
            }}
          >
            github.com/NurdauletZhalgas
          </div>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            marginTop: 12,
          }}
        >
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              color: "#FFFFFF",
              lineHeight: 1.05,
            }}
          >
            Zhalgas Nurdaulet
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            <span style={{ color: "#FB923C" }}>Junior / Intern AI Developer</span>
            <span style={{ color: "#71717A" }}>·</span>
            <span style={{ color: "#D4D4D8" }}>
              Astana IT University (Big Data · GPA 3.57)
            </span>
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#A1A1AA",
              maxWidth: 960,
              lineHeight: 1.45,
              marginTop: 6,
            }}
          >
            Building projects & automation pipelines with Claude Code, Codex, Python, SQL, and Next.js.
          </div>
        </div>

        {/* Bottom stack chips */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.09)",
            paddingTop: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 12,
            }}
          >
            {stack.map((item) => (
              <div
                key={item}
                style={{
                  padding: "8px 16px",
                  borderRadius: 10,
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#E4E4E7",
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                {item}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#FB923C",
            }}
          >
            @Al1kaak
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
