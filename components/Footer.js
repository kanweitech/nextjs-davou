import React from "react";

const Footer = () => (
  <footer style={{
    width: "100%",
    padding: "1rem",
    background: "#f5f5f5",
    textAlign: "center",
    borderTop: "1px solid #eaeaea",
    position: "fixed",
    left: 0,
    bottom: 0
  }}>
    <span>© {new Date().getFullYear()} DAVOU MUSA GYANG. All rights reserved.</span>
  </footer>
);

export default Footer;