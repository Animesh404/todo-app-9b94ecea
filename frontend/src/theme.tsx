import { createSystem, defaultConfig } from "@chakra-ui/react"
import { buttonRecipe } from "./theme/button.recipe"

export const system = createSystem(defaultConfig, {
  globalCss: {
    html: {
      fontSize: "18px",
      fontFamily: "'Inter', 'Arial Black', sans-serif",
    },
    body: {
      fontSize: "1rem",
      fontWeight: "bold",
      margin: 0,
      padding: 0,
      backgroundColor: "#FFEAA7",
      color: "#2D3436",
    },
    ".main-link": {
      color: "ui.main",
      fontWeight: "900",
      textDecoration: "none",
    },
    ".neobrutalist-card": {
      backgroundColor: "#FFFFFF",
      border: "4px solid #2D3436",
      borderRadius: "0",
      boxShadow: "8px 8px 0px #FF6B6B",
      padding: "20px",
      margin: "16px 0",
      transform: "rotate(-1deg)",
      transition: "all 0.2s ease",
      "&:hover": {
        transform: "rotate(0deg) scale(1.02)",
        boxShadow: "12px 12px 0px #FF6B6B",
      },
    },
    ".neobrutalist-button": {
      backgroundColor: "#74B9FF",
      border: "4px solid #2D3436",
      borderRadius: "0",
      boxShadow: "4px 4px 0px #2D3436",
      color: "#2D3436",
      fontWeight: "900",
      textTransform: "uppercase",
      padding: "12px 24px",
      transition: "all 0.1s ease",
      "&:hover": {
        transform: "translate(-2px, -2px)",
        boxShadow: "6px 6px 0px #2D3436",
        backgroundColor: "#0984E3",
      },
      "&:active": {
        transform: "translate(2px, 2px)",
        boxShadow: "2px 2px 0px #2D3436",
      },
    },
    ".neobrutalist-input": {
      backgroundColor: "#FFFFFF",
      border: "4px solid #2D3436",
      borderRadius: "0",
      padding: "12px",
      fontSize: "16px",
      fontWeight: "bold",
      "&:focus": {
        outline: "none",
        boxShadow: "0 0 0 4px #FF6B6B",
      },
    },
  },
  theme: {
    tokens: {
      colors: {
        ui: {
          main: { value: "#FF6B6B" },
          secondary: { value: "#74B9FF" },
          accent: { value: "#FFEAA7" },
          dark: { value: "#2D3436" },
          light: { value: "#FFFFFF" },
        },
        neobrutalist: {
          pink: { value: "#FF6B6B" },
          blue: { value: "#74B9FF" },
          yellow: { value: "#FFEAA7" },
          green: { value: "#00B894" },
          purple: { value: "#A29BFE" },
          orange: { value: "#FD79A8" },
          dark: { value: "#2D3436" },
          light: { value: "#FFFFFF" },
        },
      },
      fonts: {
        body: "'Inter', 'Arial Black', sans-serif",
        heading: "'Inter', 'Arial Black', sans-serif",
      },
      fontWeights: {
        normal: 700,
        bold: 900,
      },
    },
    recipes: {
      button: buttonRecipe,
    },
  },
})
