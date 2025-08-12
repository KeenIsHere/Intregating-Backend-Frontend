import { useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

const Landing = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("home");

  const handleLogout = () => {
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  const destinations = [
    {
      name: "Everest Base Camp",
      image: "./assets/everest.jpg",
      price: "$2,999",
      duration: "14 Days",
      description: "Experience the majestic Himalayas with our expertly guided trek to Everest Base Camp."
    },
    {
      name: "Annapurna Circuit",
      image: "./assets/annapurna.jpg",
      price: "$1,899",
      duration: "12 Days",
      description: "Journey through diverse landscapes and traditional villages in the Annapurna region."
    },
    {
      name: "Kathmandu Valley",
      image: "./assets/kathmandu.jpg",
      price: "$599",
      duration: "5 Days",
      description: "Explore ancient temples, palaces, and vibrant markets in Nepal's cultural heart."
    },
    {
      name: "Pokhara Adventure",
      image: "./assets/pokhara.jpg",
      price: "$899",
      duration: "7 Days",
      description: "Experience paragliding, boating, and mountain views in Nepal's adventure capital."
    }
  ];

  const services = [
    { icon: "🏔️", title: "Mountain Expeditions", description: "Professional guided treks to world's highest peaks" },
    { icon: "🏨", title: "Luxury Accommodation", description: "Comfortable stays in premium hotels and lodges" },
    { icon: "🚁", title: "Helicopter Tours", description: "Breathtaking aerial views of the Himalayas" },
    { icon: "🧭", title: "Expert Guides", description: "Local guides with years of experience and knowledge" }
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      {/* Header */}
      <header style={{
        background: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)",
        color: "white",
        padding: "1rem 0",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 2rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#e74c3c"
            }}>🏔️</div>
            <h1 style={{
              fontSize: "2.5rem",
              fontWeight: "bold",
              margin: "0",
              background: "linear-gradient(45deg, #e74c3c, #f39c12)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent"
            }}>GhummGhamm</h1>
          </div>
          
          <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <button
              onClick={() => setActiveSection("home")}
              style={{
                background: "none",
                border: "none",
                color: activeSection === "home" ? "#e74c3c" : "white",
                fontSize: "1.1rem",
                cursor: "pointer",
                padding: "0.5rem 1rem",
                borderRadius: "5px",
                transition: "all 0.3s ease"
              }}
            >
              Home
            </button>
            <button
              onClick={() => setActiveSection("destinations")}
              style={{
                background: "none",
                border: "none",
                color: activeSection === "destinations" ? "#e74c3c" : "white",
                fontSize: "1.1rem",
                cursor: "pointer",
                padding: "0.5rem 1rem",
                borderRadius: "5px",
                transition: "all 0.3s ease"
              }}
            >
              Destinations
            </button>
            <button
              onClick={() => setActiveSection("services")}
              style={{
                background: "none",
                border: "none",
                color: activeSection === "services" ? "#e74c3c" : "white",
                fontSize: "1.1rem",
                cursor: "pointer",
                padding: "0.5rem 1rem",
                borderRadius: "5px",
                transition: "all 0.3s ease"
              }}
            >
              Services
            </button>
            <button
              onClick={handleLogout}
              style={{
                background: "linear-gradient(45deg, #e74c3c, #c0392b)",
                border: "none",
                color: "white",
                fontSize: "1rem",
                cursor: "pointer",
                padding: "0.8rem 1.5rem",
                borderRadius: "25px",
                fontWeight: "600",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 15px rgba(231, 76, 60, 0.3)"
              }}
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      {activeSection === "home" && (
        <section style={{
          background: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('./assets/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "white"
        }}>
          <div style={{ maxWidth: "800px", padding: "0 2rem" }}>
            <h2 style={{
              fontSize: "4rem",
              fontWeight: "bold",
              marginBottom: "1rem",
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)"
            }}>
              Adventure Awaits in Nepal
            </h2>
            <p style={{
              fontSize: "1.5rem",
              marginBottom: "2rem",
              textShadow: "1px 1px 2px rgba(0,0,0,0.5)"
            }}>
              Discover the breathtaking beauty of the Himalayas with our expertly crafted travel experiences
            </p>
            <button
              onClick={() => setActiveSection("destinations")}
              style={{
                background: "linear-gradient(45deg, #e74c3c, #f39c12)",
                border: "none",
                color: "white",
                fontSize: "1.2rem",
                padding: "1rem 2rem",
                borderRadius: "30px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.3s ease",
                boxShadow: "0 6px 20px rgba(231, 76, 60, 0.4)"
              }}
            >
              Explore Destinations
            </button>
          </div>
        </section>
      )}

      {/* Destinations Section */}
      {activeSection === "destinations" && (
        <section style={{ padding: "4rem 0", maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{
            textAlign: "center",
            fontSize: "3rem",
            marginBottom: "3rem",
            color: "#2c3e50"
          }}>
            Popular Destinations
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            padding: "0 2rem"
          }}>
            {destinations.map((dest, index) => (
              <div key={index} style={{
                backgroundColor: "white",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                cursor: "pointer"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
              }}>
                <div style={{
                  height: "200px",
                  background: `linear-gradient(45deg, #3498db, #2980b9)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "3rem",
                  color: "white"
                }}>
                  🏔️
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", color: "#2c3e50" }}>
                    {dest.name}
                  </h3>
                  <p style={{ color: "#7f8c8d", marginBottom: "1rem", lineHeight: "1.6" }}>
                    {dest.description}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#e74c3c" }}>
                      {dest.price}
                    </span>
                    <span style={{ color: "#95a5a6", fontSize: "0.9rem" }}>
                      {dest.duration}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Services Section */}
      {activeSection === "services" && (
        <section style={{ padding: "4rem 0", backgroundColor: "white", minHeight: "70vh" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
            <h2 style={{
              textAlign: "center",
              fontSize: "3rem",
              marginBottom: "3rem",
              color: "#2c3e50"
            }}>
              Our Services
            </h2>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "2rem"
            }}>
              {services.map((service, index) => (
                <div key={index} style={{
                  textAlign: "center",
                  padding: "2rem",
                  borderRadius: "15px",
                  background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                  transition: "transform 0.3s ease"
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                    {service.icon}
                  </div>
                  <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem", color: "#2c3e50" }}>
                    {service.title}
                  </h3>
                  <p style={{ color: "#7f8c8d", lineHeight: "1.6" }}>
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{
        background: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)",
        color: "white",
        padding: "3rem 0 2rem",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem",
            marginBottom: "2rem"
          }}>
            <div>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem", color: "#e74c3c" }}>
                GhummGhamm Travel
              </h3>
              <p style={{ color: "#bdc3c7", lineHeight: "1.6" }}>
                Your trusted partner for unforgettable adventures in Nepal's magnificent landscapes.
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Contact Info</h4>
              <p style={{ color: "#bdc3c7", margin: "0.5rem 0" }}>📧 info@ghummghamm.com</p>
              <p style={{ color: "#bdc3c7", margin: "0.5rem 0" }}>📞 +977-1-234-5678</p>
              <p style={{ color: "#bdc3c7", margin: "0.5rem 0" }}>📍 Kathmandu, Nepal</p>
            </div>
            <div>
              <h4 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Follow Us</h4>
              <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
                <span style={{ fontSize: "1.5rem", cursor: "pointer" }}>📘</span>
                <span style={{ fontSize: "1.5rem", cursor: "pointer" }}>📷</span>
                <span style={{ fontSize: "1.5rem", cursor: "pointer" }}>🐦</span>
              </div>
            </div>
          </div>
          <div style={{
            borderTop: "1px solid #34495e",
            paddingTop: "1rem",
            color: "#95a5a6"
          }}>
            <p>© 2024 GhummGhamm Travel Agency. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;