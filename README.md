# Gradient Background Generator

A powerful Next.js application for creating stunning SVG gradient backgrounds with real-time preview, interactive color wheel, and intelligent color harmony recommendations.

## Features

- **Real-time Preview**: See your gradient backgrounds update instantly as you modify colors
- **Interactive Color Wheel**: Visual color selection with dual-mode operation
  - **Free Selection Mode**: Click on the color wheel to freely choose colors
  - **Recommendation Mode**: AI-powered color harmony suggestions based on color theory
- **Color Harmony Algorithms**: Built-in support for 6 professional color schemes
  - Complementary (互补色)
  - Analogous (类似色)
  - Triadic (三色配色)
  - Split-Complementary (分裂互补色)
  - Tetradic (四色配色)
  - Square (方形配色)
- **Preset Templates**: Choose from professionally designed color combinations
- **API Integration**: Generate gradients programmatically via REST API
- **SVG Export**: Download your creations as high-quality SVG files
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Color Theory & Algorithms

This project implements professional color theory algorithms based on the HSL color space:

### Color Harmony Types

1. **Complementary (互补色)**: Colors opposite each other on the color wheel (180° apart)
   - High contrast, ideal for accent colors
   - Example: Red (#FF0000) ↔ Cyan (#00FFFF)

2. **Analogous (类似色)**: Colors adjacent to each other on the color wheel (±30°)
   - Low contrast, harmonious and pleasing to the eye
   - Example: Red → Red-Orange + Red-Violet

3. **Triadic (三色配色)**: Three colors equally spaced on the color wheel (120° apart)
   - Vibrant and balanced
   - Example: Red + Green + Blue

4. **Split-Complementary (分裂互补色)**: Base color + two colors adjacent to its complement
   - Strong visual contrast with less tension
   - Example: Red + Blue-Green + Yellow-Green

5. **Tetradic (四色配色)**: Two pairs of complementary colors (rectangle on color wheel)
   - Rich and complex color schemes
   - Example: Red + Yellow + Cyan + Blue

6. **Square (方形配色)**: Four colors equally spaced on the color wheel (90° apart)
   - Balanced and versatile
   - Example: Red + Yellow + Cyan + Magenta

### Technical Implementation

The color algorithms are implemented in `/src/lib/colorUtils.ts` using HSL (Hue, Saturation, Lightness) color space for intuitive color wheel operations.

Key functions:
- `hexToHsl()` / `hslToHex()`: Color space conversion
- `getComplementaryColor()`: Calculate complementary colors
- `getHarmonyColors()`: Generate color palettes based on harmony type
- `wheelPositionToColor()`: Convert wheel coordinates to colors

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd gradient-background-gengrator

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

### Using the Color Wheel

1. **Switch to Color Wheel Tab**: Click on the "色轮" tab in the Colors section
2. **Free Selection Mode**:
   - Click anywhere on the color wheel to select the primary color
   - Hold Shift and click to select the secondary color
   - Adjust the lightness slider to brighten or darken colors
3. **Recommendation Mode**:
   - Click "推荐配色" button to switch modes
   - Select a base color on the wheel
   - Choose from 6 recommended color harmony schemes

### Managing Colors

- **Color Wheel Mode**: Select up to 2 colors on the wheel, plus additional colors via the list
- **List Mode**: Add up to 8 colors using the color picker
- **Presets**: Click on preset cards to apply predefined color combinations

### Exporting Gradients

- **Download SVG**: Click the "Download SVG" button to save your gradient
- **API Link**: Copy the API link for programmatic access

## Testing

Run the color utility tests:

```bash
# Run all tests
npm test

# Or run the color utility test directly
npx tsx src/lib/__tests__/colorUtils.test.ts
```

The test suite covers:
- Color space conversions (HEX ↔ HSL)
- All 6 color harmony algorithms
- Wheel position calculations
- Color adjustments (lightness/saturation)

## API Usage

Generate gradients programmatically using the REST API:

```
GET https://gbg.nuclearrockstone.xyz/api?colors=hex_FF0000&colors=hex_00FF00&width=800&height=600
```

### Parameters:
- `colors`: Hex colors with `hex_` prefix (e.g., `hex_FF0000` for red)
- `width`: Image width in pixels (100-2000)
- `height`: Image height in pixels (100-2000)

### Example Response:
Returns an SVG image with the specified gradient.

## Development

### Project Structure

```
src/
├── app/
│   ├── api/route.ts          # API endpoint for gradient generation
│   ├── page.tsx              # Main application page
│   └── globals.css           # Global styles
├── components/
│   ├── ColorWheel.tsx        # Interactive color wheel component
│   └── ui/                   # UI components (Button, Input, Card)
├── hooks/
│   └── useGradientGenerator.tsx  # Gradient generation hook
├── lib/
│   ├── colorUtils.ts         # Color theory algorithms
│   ├── constants.ts          # Color presets
│   ├── utils.ts              # Utility functions
│   └── services/
│       └── gradientGenerator.ts  # SVG generation logic
└── lib/__tests__/
    └── colorUtils.test.ts    # Test suite for color algorithms
```

### Available Scripts

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run preview      # Preview on Cloudflare runtime
npm run deploy       # Deploy to Cloudflare
```

## Deploy

Deploy the application to Cloudflare:

```bash
npm run deploy
```

## Custom Domain

The deployed application is available at:

**gbg.nuclearrockstone.xyz**

Configure your DNS and Cloudflare settings accordingly (add the appropriate CNAME/A records and route the domain to your Cloudflare deployment).

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI + Custom components
- **Icons**: Lucide React
- **Deployment**: Cloudflare Pages (OpenNext)

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Color Theory - HTML Color Codes](https://htmlcolorcodes.com/color-picker/)
- [OpenNext.js Cloudflare](https://opennext.js.org/cloudflare)

## License

This project is open source and available under the MIT License.
