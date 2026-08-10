// Tailwind configuration
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "on-secondary-fixed": "#2b1613",
                "inverse-primary": "#ffb4ab",
                "on-surface": "#1e1b18",
                "on-tertiary-fixed-variant": "#4a463e",
                "tertiary-fixed-dim": "#ccc6bb",
                "surface-tint": "#b91b1d",
                "on-secondary-container": "#795c57",
                "surface-container-highest": "#e9e1dc",
                "tertiary-container": "#605c53",
                "on-primary-fixed": "#410002",
                "primary-fixed": "#ffdad6",
                "tertiary": "#48453c",
                "primary": "#90000c",
                "on-secondary-fixed-variant": "#5b403c",
                "on-tertiary-container": "#dbd5c9",
                "secondary-fixed": "#ffdad4",
                "primary-container": "#b7191c",
                "secondary-fixed-dim": "#e3beb8",
                "background": "#fff8f5",
                "surface-container-high": "#efe6e2",
                "on-tertiary": "#ffffff",
                "inverse-surface": "#34302c",
                "secondary": "#745853",
                "on-background": "#1e1b18",
                "on-primary-container": "#ffc9c3",
                "error": "#ba1a1a",
                "outline-variant": "#e4beb9",
                "on-primary-fixed-variant": "#93000d",
                "outline": "#8f6f6c",
                "on-secondary": "#ffffff",
                "inverse-on-surface": "#f8efea",
                "surface-container": "#f5ece7",
                "surface-bright": "#fff8f5",
                "tertiary-fixed": "#e8e2d6",
                "on-tertiary-fixed": "#1e1b14",
                "surface-dim": "#e1d8d4",
                "error-container": "#ffdad6",
                "primary-fixed-dim": "#ffb4ab",
                "surface-variant": "#e9e1dc",
                "secondary-container": "#fed7d0",
                "on-error-container": "#93000a",
                "surface": "#fff8f5",
                "surface-container-low": "#fbf2ed",
                "on-surface-variant": "#5b403d",
                "on-primary": "#ffffff",
                "on-error": "#ffffff",
                "surface-container-lowest": "#ffffff"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            "spacing": {
                "container-max": "1280px",
                "unit": "8px",
                "gutter": "24px",
                "margin-mobile": "20px",
                "margin-desktop": "64px"
            },
            "fontFamily": {
                "display-lg": ["Bodoni Moda"],
                "display-lg-mobile": ["Bodoni Moda"],
                "body-lg": ["Hanken Grotesk"],
                "body-md": ["Hanken Grotesk"],
                "headline-md": ["Bodoni Moda"],
                "headline-lg": ["Bodoni Moda"],
                "label-md": ["Hanken Grotesk"]
            },
            "fontSize": {
                "display-lg": ["72px", { "lineHeight": "80px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "display-lg-mobile": ["48px", { "lineHeight": "52px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                "headline-md": ["32px", { "lineHeight": "40px", "fontWeight": "600" }],
                "headline-lg": ["40px", { "lineHeight": "48px", "fontWeight": "600" }],
                "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }]
            }
        }
    }
};

// Simple Intersection Observer for fade-in animations
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));
});