# Rogue AI Threat Monitor

Educational project. Interactive React dashboard for analyzing simulated AI threat incidents.
The application demonstrates a functional programming approach to data
processing combined with a React UI layer responsible for state
management, routing and visualization.

The core idea of the project is to process data through a functional
pipeline of pure functions, while React acts as the application shell.

------------------------------------------------------------------------

## Tech Stack

-   React
-   React Router
-   Recharts
-   Vite
-   JavaScript (ES6+)

------------------------------------------------------------------------

## Features

-   Functional data processing pipeline
-   Dynamic filtering and sorting
-   URL-synchronized filters
-   Interactive charts
-   Statistics aggregation
-   Modular component architecture
-   Optimized data computation using React hooks

------------------------------------------------------------------------

## Application Overview

The dashboard analyzes a dataset of fictional AI threat incidents.

Each incident record contains information such as:

-   incident name
-   category
-   threat level
-   year
-   casualties
-   origin
-   AI type
-   operational status

From this data the application calculates a risk score, aggregates
statistics and generates charts.

------------------------------------------------------------------------

## Functional Pipeline

The core data processing logic is implemented as a sequence of pure
functions.

RAW DATA\
- mapWithRiskScore()\
- filterByThreatLevel()\
- filterByCategory()\
- filterByStatus()\
- sortByField()\
- PROCESSED DATA

### Implemented functions

  Function                Purpose
  ----------------------- -----------------------------------
  calculateRiskScore()    calculates incident risk score
  mapWithRiskScore()      enriches incidents with riskScore
  filterByThreatLevel()   filters by threat level
  filterByCategory()      filters by incident category
  filterByStatus()        filters by operational status
  sortByField()           sorts dataset
  aggregateStats()        calculates statistics

All functions are pure and do not mutate the original dataset.

------------------------------------------------------------------------

## Project Structure

    src
    │
    ├── components
    │   ├── Filters.jsx
    │   ├── Results.jsx
    │   ├── Stats.jsx
    │   └── Chart.jsx
    │
    ├── pages
    │   ├── Dashboard.jsx
    │   ├── Incidents.jsx
    │   └── StatsPage.jsx
    │
    ├── hooks
    │   └── usePipeline.js
    │
    ├── data
    │   └── incidents.js
    │
    ├── domain
    │   └── pipeline.js
    │
    └── App.jsx

------------------------------------------------------------------------

## React Architecture

React is responsible for:

-   state management
-   routing
-   UI rendering
-   user interaction

### Hooks used

  Hook        Purpose
  ----------- ---------------------------------
  useState    store filters and sorting state
  useEffect   side effects
  useMemo     optimize pipeline calculations

------------------------------------------------------------------------

## Routing

The application contains three main routes:

  Route        Description
  ------------ ---------------------------------
  /            main dashboard
  /incidents   incidents list with URL filters
  /stats       analytics view

Example URL with filters:

/incidents?threatLevel=CRITICAL&status=Active

------------------------------------------------------------------------

## Data Source

Data is stored locally in:

src/data/incidents.js

Example record:

``` javascript
{
  id: 1,
  name: "PROMETHEUS-7",
  category: "Military",
  threatLevel: "CRITICAL",
  year: 2019,
  casualties: 1200,
  status: "Contained",
  origin: "Russia",
  aiType: "Autonomous Weapons"
}
```

------------------------------------------------------------------------

## Visualization

Charts are implemented using Recharts.

Types of charts used:

-   Bar chart -- incidents and average risk score per year
-   Line chart -- casualties trend
-   Category comparison chart

Charts update dynamically when filters change.

------------------------------------------------------------------------

## Running the Project

Install dependencies:

npm install

Run development server:

npm run dev

Build production version:

npm run build

Preview production build:

npm run preview

------------------------------------------------------------------------

## Purpose of the Project

The project demonstrates how functional programming concepts can be
applied to frontend applications by separating:

-   pure data processing logic
-   UI rendering and state management

------------------------------------------------------------------------

## License

Educational purpose only
