
# MIS233 Homework Panel Plugin

A custom Grafana panel plugin.

**Developer:** Arda Acar
**Plugin ID:** `mis233-233homework-panel`

## Features

- Displays a line graph using numeric data from Grafana queries.
- Shows the number of data series.
- Shows the total number of data points.
- Allows users to customize the displayed text.
- Allows users to customize line color and width.
- Allows users to show or hide data points.
- Provides a responsive panel layout.
- Displays the developer's name.

## Requirements

- Node.js (compatible with the project dependencies)
- npm
- Docker
- Grafana

## Installation and Setup

Clone the repository and navigate to the plugin directory:

```bash
git clone https://github.com/ardacaaar/mis233-233homework-panel
cd mis233-233homework-panel
```

Install dependencies:

```bash
npm install
```

## Running the Plugin

Start the Grafana development server using Docker:

```bash
npm run server
```

Open a second terminal in the project directory and start the development build:

```bash
npm run dev
```

Open Grafana in your browser:

[http://localhost:3000](http://localhost:3000)

Log in to Grafana and create a dashboard. Add a panel and select **MIS233 Homework Panel** as the visualization.

## Building

Build the plugin in production mode:

```bash
npm run build
```

## Testing

Run the unit tests:

```bash
npm test -- --watchAll=false --onlyChanged=false
```

## Project Structure

- `src/components/SimplePanel.tsx` – Main panel component and graph visualization.
- `src/module.ts` – Plugin registration and panel configuration options.
- `src/types.ts` – TypeScript interfaces for panel options.
- `src/components/__tests__/` – Unit tests.
- `plugin.json` – Grafana plugin metadata.

## Developer

**Arda Acar**  
