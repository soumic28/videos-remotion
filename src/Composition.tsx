import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const MyComposition = ({ name, title, company, image }: { name: string, title: string, company: string, image: string }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animate a value from 0 to 1 using a spring physics simulation for the image
  const imageScale = spring({
    fps,
    frame,
    config: { damping: 12, stiffness: 90, mass: 0.5 },
  });

  // Fade in and slide up text
  const textOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  
  const textY = interpolate(frame, [15, 35], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Background color animation
  const bgHue = interpolate(frame, [0, 120], [220, 260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: `hsl(${bgHue}, 80%, 90%)`, justifyContent: "center", alignItems: "center", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", backgroundColor: "white", padding: "60px", borderRadius: "30px", boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}>
        <Img 
          src={image} 
          style={{ width: 250, height: 250, borderRadius: "50%", transform: `scale(${imageScale})`, objectFit: "cover", boxShadow: "0 10px 20px rgba(0,0,0,0.15)", marginBottom: "30px" }} 
        />
        <div style={{ opacity: textOpacity, transform: `translateY(${textY}px)`, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontSize: 64, fontWeight: "bold", color: "#111827", marginBottom: "10px" }}>
            {name}
          </div>
          <div style={{ fontSize: 32, fontWeight: "500", color: "#4B5563", marginBottom: "5px" }}>
            {title}
          </div>
          <div style={{ fontSize: 24, fontWeight: "bold", color: "#6366F1", textTransform: "uppercase", letterSpacing: "2px" }}>
            @ {company}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
