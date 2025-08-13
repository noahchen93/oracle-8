// backgrounds.js - Generates and manages the camouflage background pattern

(function() {
    const colors = {
        dark: [
            '#0a0a0a', '#0d0d0d', '#101010', '#121212', 
            '#151515', '#171717', '#191919', '#1c1c1c'
        ],
        medium: [
            '#1e1e1e', '#212121', '#232323', '#262626',
            '#282828', '#2a2a2a', '#2d2d2d', '#2f2f2f'
        ],
        light: [
            '#313131', '#343434', '#363636', '#383838',
            '#3a3a3a', '#3d3d3d', '#3f3f3f', '#414141'
        ]
    };

    // Function to generate a random camouflage pattern SVG
    function generateCamoPattern() {
        const patternSize = 300;
        const cellSize = 50;
        const numCells = patternSize / cellSize;
        
        let svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <defs>
                <pattern id="camoPattern" width="${patternSize}" height="${patternSize}" patternUnits="userSpaceOnUse">`;
        
        // Generate a grid of cells with random colors
        for (let y = 0; y < numCells; y++) {
            for (let x = 0; x < numCells; x++) {
                const colorSet = Math.random() < 0.2 ? colors.light : 
                               Math.random() < 0.5 ? colors.medium : colors.dark;
                const color = colorSet[Math.floor(Math.random() * colorSet.length)];
                
                svgContent += `<path d="M ${x * cellSize},${y * cellSize} L ${(x+1) * cellSize},${y * cellSize} L ${(x+1) * cellSize},${(y+1) * cellSize} L ${x * cellSize},${(y+1) * cellSize} Z" fill="${color}"/>`;
            }
        }
        
        svgContent += `</pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#camoPattern)"/>
        </svg>`;
        
        return svgContent;
    }

    // Function to apply the camouflage background
    function applyCamoBackground() {
        const camoSvg = generateCamoPattern();
        const svgBlob = new Blob([camoSvg], {type: 'image/svg+xml'});
        const url = URL.createObjectURL(svgBlob);
        
        const camoElement = document.querySelector('.camo-background');
        if (camoElement) {
            camoElement.style.backgroundImage = `url(${url})`;
            camoElement.style.opacity = '0.3';
        }
    }

    // Apply camo background on DOM content loaded
    document.addEventListener('DOMContentLoaded', applyCamoBackground);
})();
