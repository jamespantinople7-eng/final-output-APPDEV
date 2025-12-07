import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Divider,
  Box,
  Avatar,
  Grid,
} from "@mui/material";

export default function ProfileCard() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        padding: "50px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #eef2f3, #dfe9f3)",
      }}
    >
      <Card
        sx={{
          maxWidth: 950,
          width: "100%",
          borderRadius: 5,
          overflow: "hidden",
          boxShadow: "0 12px 45px rgba(0,0,0,0.15)",
          animation: "fadeIn 1.2s ease",
          background: "rgba(255, 255, 255, 0.95)",
          "@keyframes fadeIn": {
            "0%": { opacity: 0, transform: "translateY(20px)" },
            "100%": { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        {/* ====== HEADER SECTION WITH IMAGE ====== */}
        <Box
          sx={{
            background:
              "linear-gradient(135deg, #2563eb, #4f46e5, #7c3aed)",
            padding: "40px 20px",
            textAlign: "center",
            color: "white",
          }}
        >
          <Avatar
            src="/src/assets/profile.jpg"
            sx={{
              width: 160,
              height: 160,
              border: "5px solid rgba(255,255,255,0.7)",
              margin: "0 auto",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              borderRadius: "50%",
            }}
          />

          <Typography
            variant="h3"
            sx={{
              mt: 3,
              fontWeight: 800,
              letterSpacing: "1px",
            }}
          >
            James Pantinople
          </Typography>

          <Typography
            variant="h6"
            sx={{ opacity: 0.9, fontWeight: 300 }}
          >
            Aspiring Full-Stack Developer • UI/UX Enthusiast • Creative Builder
          </Typography>
        </Box>

        {/* ====== MAIN CONTENT ====== */}
        <CardContent sx={{ padding: "40px" }}>

          {/* ABOUT SECTION */}
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, mb: 1 }}
          >
            About Me
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, color: "#444" }}>
            Passionate student developer specializing in modern web technologies,
            user-centered UI/UX design, and efficient system development. I enjoy
            building real-world applications with clean architecture and
            meaningful user experiences.
          </Typography>

          <Divider sx={{ mb: 4 }} />

          <Grid container spacing={4}>
            {/* ======= SKILLS ======= */}
            <Grid item xs={12} md={6}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                Skills
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip label="React" sx={chip} />
                <Chip label="JavaScript" sx={chip} />
                <Chip label="Material UI" sx={chip} />
                <Chip label="VB.NET" sx={chip} />
                <Chip label="MySQL" sx={chip} />
                <Chip label="HTML/CSS" sx={chip} />
              </Stack>
            </Grid>

            {/* ======= INTERESTS ======= */}
            <Grid item xs={12} md={6}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                Interests
              </Typography>

              <Typography variant="body1" sx={{ color: "#444" }}>
                • Web Development  
                • UI/UX Design  
                • System Architecture  
                • Clean Code Practices  
                • Modern JavaScript Frameworks  
              </Typography>
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          {/* ======= PROFESSIONAL PROFILE ======= */}
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, mb: 2 }}
          >
            Professional Profile
          </Typography>

          <Typography variant="body1" sx={{ color: "#444", lineHeight: 1.8 }}>
            <strong style={{ fontWeight: 600 }}>Experience:</strong>
            <br />• Cyber Cafe Management System  
            <br />• POS Cake Ordering System  
            <br />• TrackBack Lost & Found System  

            <br /><br />

            <strong style={{ fontWeight: 600 }}>Education:</strong>
            <br />• Bachelor of Science in Computer Science  

            <br /><br />

            <strong style={{ fontWeight: 600 }}>Featured Projects:</strong>
            <br />• TrackBack Lost & Found Web System  
            <br />• CyberCafe Management System  
            <br />• Goldilocks POS Ordering System  
          </Typography>

        </CardContent>
      </Card>
    </Box>
  );
}

const chip = {
  background: "#eef2ff",
  fontWeight: 600,
  borderRadius: "8px",
  paddingX: "6px",
};
