import { useState, useMemo } from 'react'
import {
  campusMapData,
} from './data'
import logo from './image/cit logo.png'
import imgActualBins from './image/bins.jpg'

// Map image lookup for garbage can photos (All bins show the actual CIT-U bins.jpg as requested)
const binImageMap = {
  actual: imgActualBins,
  hallway: imgActualBins,
  engineering: imgActualBins,
  academic: imgActualBins,
}

// Crisp SVG Icons (Enterprise UI)
const Icons = {
  Server: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
      <line x1="6" y1="6" x2="6.01" y2="6"></line>
      <line x1="6" y1="18" x2="6.01" y2="18"></line>
    </svg>
  ),
  Activity: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  ),
  Cpu: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2"></rect>
      <rect x="9" y="9" width="6" height="6"></rect>
      <line x1="9" y1="1" x2="9" y2="4"></line>
      <line x1="15" y1="1" x2="15" y2="4"></line>
      <line x1="9" y1="20" x2="9" y2="23"></line>
      <line x1="15" y1="20" x2="15" y2="23"></line>
      <line x1="20" y1="9" x2="23" y2="9"></line>
      <line x1="20" y1="14" x2="23" y2="14"></line>
      <line x1="1" y1="9" x2="4" y2="9"></line>
      <line x1="1" y1="14" x2="4" y2="14"></line>
    </svg>
  ),
  AlertTriangle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
      <line x1="12" y1="9" x2="12" y2="13"></line>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
  ),
  CheckCircle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  ),
  RefreshCw: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"></polyline>
      <polyline points="1 20 1 14 7 14"></polyline>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
    </svg>
  ),
  Download: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  ),
  Search: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  Terminal: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5"></polyline>
      <line x1="12" y1="19" x2="20" y2="19"></line>
    </svg>
  ),
  Plus: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  Layers: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
      <polyline points="2 17 12 22 22 17"></polyline>
      <polyline points="2 12 12 17 22 12"></polyline>
    </svg>
  ),
  MapPin: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  ),
  Building: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
      <line x1="9" y1="22" x2="9" y2="22.01"></line>
      <line x1="15" y1="22" x2="15" y2="22.01"></line>
      <line x1="9" y1="6" x2="9" y2="6.01"></line>
      <line x1="15" y1="6" x2="15" y2="6.01"></line>
      <line x1="9" y1="10" x2="9" y2="10.01"></line>
      <line x1="15" y1="10" x2="15" y2="10.01"></line>
      <line x1="9" y1="14" x2="9" y2="14.01"></line>
      <line x1="15" y1="14" x2="15" y2="14.01"></line>
      <line x1="9" y1="18" x2="9" y2="18.01"></line>
      <line x1="15" y1="18" x2="15" y2="18.01"></line>
    </svg>
  ),
  Maximize2: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 3 21 3 21 9"></polyline>
      <polyline points="9 21 3 21 3 15"></polyline>
      <line x1="21" y1="3" x2="14" y2="10"></line>
      <line x1="3" y1="21" x2="10" y2="14"></line>
    </svg>
  ),
  Eye: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  ),
  ChevronLeft: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  ),
  Trash2: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      <line x1="10" y1="11" x2="10" y2="17"></line>
      <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
  ),
  Info: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
  ),
  Box: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
  ),
}

function App() {
  // Campus Interactive Map State (3D & 2D with Floor-by-Floor Telemetry)
  const [mapViewMode, setMapViewMode] = useState('3D') // '3D' | '2D'
  const [activeFloorLevel, setActiveFloorLevel] = useState(1) // 1..8
  const [show3DStack, setShow3DStack] = useState(false)
  const [selectedMapBuilding, setSelectedMapBuilding] = useState('ALL')
  const [selectedMapFloor, setSelectedMapFloor] = useState('ALL')
  const [mapSearch, setMapSearch] = useState('')
  const [selectedMapBin, setSelectedMapBin] = useState(null)
  const [hoveredPin, setHoveredPin] = useState(null)
  const [hoveredBuilding, setHoveredBuilding] = useState(null)
  const [isPhotoZoomed, setIsPhotoZoomed] = useState(false)

  // Active building metadata
  const activeBuilding = useMemo(() => {
    return campusMapData.buildings.find((b) => b.id === selectedMapBuilding) || null
  }, [selectedMapBuilding])

  // Available floors for current building or entire campus
  const availableFloors = useMemo(() => {
    if (activeBuilding) {
      return Array.from({ length: activeBuilding.floors }, (_, i) => i + 1)
    }
    return [1, 2, 3, 4, 5, 6, 7, 8]
  }, [activeBuilding])

  // Floor switching handler
  const handleFloorChange = (fl) => {
    if (fl === 'ALL') {
      setSelectedMapFloor('ALL')
    } else {
      const num = Number(fl)
      setSelectedMapFloor(String(num))
      setActiveFloorLevel(num)
    }
  }

  // All filtered garbage can pins (strictly pin locations)
  const filteredMapPins = useMemo(() => {
    return campusMapData.pins.filter((pin) => {
      const matchBuilding =
        selectedMapBuilding === 'ALL' || pin.buildingId === selectedMapBuilding
      const matchFloor =
        selectedMapFloor === 'ALL' || pin.floor === Number(selectedMapFloor)
      const matchSearch =
        !mapSearch ||
        pin.id.toLowerCase().includes(mapSearch.toLowerCase()) ||
        pin.name.toLowerCase().includes(mapSearch.toLowerCase()) ||
        pin.location.toLowerCase().includes(mapSearch.toLowerCase()) ||
        pin.wing.toLowerCase().includes(mapSearch.toLowerCase())
      return matchBuilding && matchFloor && matchSearch
    })
  }, [selectedMapBuilding, selectedMapFloor, mapSearch])

  // Canvas pins rendered on the map (displays current active floor level with same pattern per floor)
  const canvasMapPins = useMemo(() => {
    const targetLevel = selectedMapFloor === 'ALL' ? activeFloorLevel : Number(selectedMapFloor)
    return campusMapData.pins.filter((pin) => {
      const matchBuilding =
        selectedMapBuilding === 'ALL' || pin.buildingId === selectedMapBuilding
      const matchFloor = pin.floor === targetLevel
      const matchSearch =
        !mapSearch ||
        pin.id.toLowerCase().includes(mapSearch.toLowerCase()) ||
        pin.name.toLowerCase().includes(mapSearch.toLowerCase()) ||
        pin.location.toLowerCase().includes(mapSearch.toLowerCase()) ||
        pin.wing.toLowerCase().includes(mapSearch.toLowerCase())
      return matchBuilding && matchFloor && matchSearch
    })
  }, [selectedMapBuilding, selectedMapFloor, activeFloorLevel, mapSearch])

  const handleSelectBuildingFromMap = (buildingId) => {
    if (selectedMapBuilding === buildingId) {
      setSelectedMapBuilding('ALL')
      setSelectedMapFloor('ALL')
      setActiveFloorLevel(1)
    } else {
      setSelectedMapBuilding(buildingId)
      setSelectedMapFloor('ALL')
      setActiveFloorLevel(1)
    }
  }

  const handleNextMapBin = () => {
    if (!selectedMapBin) return
    const idx = filteredMapPins.findIndex((p) => p.id === selectedMapBin.id)
    if (idx >= 0 && idx < filteredMapPins.length - 1) {
      setSelectedMapBin(filteredMapPins[idx + 1])
    } else if (filteredMapPins.length > 0) {
      setSelectedMapBin(filteredMapPins[0])
    }
  }

  const handlePrevMapBin = () => {
    if (!selectedMapBin) return
    const idx = filteredMapPins.findIndex((p) => p.id === selectedMapBin.id)
    if (idx > 0) {
      setSelectedMapBin(filteredMapPins[idx - 1])
    } else if (filteredMapPins.length > 0) {
      setSelectedMapBin(filteredMapPins[filteredMapPins.length - 1])
    }
  }

  return (
    <div className="sys-app-container">
      {/* -------------------------------------------------------------
          CIT-U CAMPUS INTERACTIVE WASTE MAP HEADER
      ------------------------------------------------------------- */}
      <header className="sys-topbar map-topbar-clean">
        <div className="topbar-left">
          <img src={logo} alt="CIT University Logo" className="sys-logo" />
          <div className="sys-title-group">
            <span className="sys-title">CIT UNIVERSITY</span>
            <span className="sys-engine-tag">CAMPUS WASTE & GARBAGE BIN PIN LOCATOR</span>
          </div>
        </div>

        <div className="topbar-center">
          <div className="sys-telemetry-pill">
            <span className="sys-live-dot"></span>
            <span className="mono-text">{campusMapData.pins.length} ACTIVE PINS MAPPED // {campusMapData.buildings.length} BUILDINGS</span>
            <span className="pill-divider">|</span>
            <span className="mono-text">LEVELS 1 TO 8</span>
          </div>
        </div>

        <div className="topbar-right">
          <button
            className="btn-sys secondary"
            onClick={() => {
              setSelectedMapBuilding('ALL')
              setSelectedMapFloor('ALL')
              setActiveFloorLevel(1)
              setMapSearch('')
            }}
            title="Reset Map Filters"
          >
            <Icons.RefreshCw />
            <span>Reset Filters</span>
          </button>
        </div>
      </header>

      <div className="sys-map-module">
          {/* MAP CONTROLS & FILTER TOOLBAR */}
          <div className="map-toolbar-panel">
            <div className="map-toolbar-top">
              <div className="map-filter-group">
                <span className="control-label">VIEW MODE:</span>
                <div className="view-mode-toggle-group">
                  <button
                    className={`btn-mode-toggle ${mapViewMode === '3D' ? 'active' : ''}`}
                    onClick={() => setMapViewMode('3D')}
                    title="3D Isometric Architectural View with Animated Buildings"
                  >
                    <Icons.Box />
                    <span>3D Isometric</span>
                  </button>
                  <button
                    className={`btn-mode-toggle ${mapViewMode === '2D' ? 'active' : ''}`}
                    onClick={() => setMapViewMode('2D')}
                    title="2D CAD Blueprint Layout"
                  >
                    <Icons.Layers />
                    <span>2D Blueprint</span>
                  </button>
                  <button
                    className={`btn-mode-toggle stack-toggle ${show3DStack ? 'active' : ''}`}
                    onClick={() => setShow3DStack(!show3DStack)}
                    title="Toggle 3D Exploded Floor Stack Inspector"
                  >
                    <Icons.Building />
                    <span>3D Floor Stack</span>
                  </button>
                </div>
              </div>

              <div className="map-filter-group">
                <span className="control-label">BUILDING SCOPE:</span>
                <div className="building-pills-wrap">
                  <button
                    className={`building-pill ${selectedMapBuilding === 'ALL' ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedMapBuilding('ALL')
                      setSelectedMapFloor('ALL')
                      setActiveFloorLevel(1)
                    }}
                  >
                    All Buildings ({campusMapData.buildings.length})
                  </button>
                  {campusMapData.buildings.map((b) => (
                    <button
                      key={b.id}
                      className={`building-pill ${selectedMapBuilding === b.id ? 'active' : ''}`}
                      onClick={() => handleSelectBuildingFromMap(b.id)}
                    >
                      <Icons.Building />
                      <span>{b.shortName}</span>
                      <span className="pill-badge">{b.floors}F</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="map-filter-group">
                <span className="control-label">FLOOR SELECTION:</span>
                <div className="floor-pills-wrap">
                  <button
                    className={`floor-pill ${selectedMapFloor === 'ALL' ? 'active' : ''}`}
                    onClick={() => handleFloorChange('ALL')}
                  >
                    All Floors
                  </button>
                  {availableFloors.map((fl) => (
                    <button
                      key={fl}
                      className={`floor-pill ${selectedMapFloor === String(fl) || (selectedMapFloor === 'ALL' && activeFloorLevel === fl) ? 'active' : ''}`}
                      onClick={() => handleFloorChange(fl)}
                    >
                      {fl}F
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="map-toolbar-bottom">
              <div className="search-input-box map-search">
                <Icons.Search />
                <input
                  type="text"
                  placeholder="Search pin location or building (NGE, RTL, GLE, etc.)..."
                  value={mapSearch}
                  onChange={(e) => setMapSearch(e.target.value)}
                />
              </div>

              <div className="map-stats-summary">
                <span className="stat-item mono-text">
                  <strong>{canvasMapPins.length}</strong> Pin Locations on Floor {activeFloorLevel}
                </span>
                <span className="stat-divider">|</span>
                <span className="stat-item mono-text">
                  <strong>{filteredMapPins.length}</strong> Total Campus Pins Mapped
                </span>
              </div>
            </div>
          </div>

          {/* ACTIVE FLOOR LEVEL INDICATOR & STEPPER */}
          <div className="floor-level-indicator-bar">
            <div className="floor-stepper-left">
              <span className="stepper-badge mono-text">{mapViewMode === '3D' ? '3D ARCHITECTURAL VIEW' : '2D CAD BLUEPRINT'}</span>
              <span className="stepper-title">
                {activeBuilding ? `${activeBuilding.name} — Floor ${activeFloorLevel}` : `Campus View — Active Floor ${activeFloorLevel}`}
              </span>
              <span className="stepper-subtext mono-text">
                {activeBuilding
                  ? (activeBuilding.id === 'LRAC'
                    ? 'LRAC: 1 floor (No garbage bins)'
                    : `Same pin placement pattern replicated on every floor (${activeBuilding.shortName}: ${activeBuilding.floors} floors)`)
                  : 'Same pin placement pattern replicated on every floor (e.g. GLE: 8 floors, RTL: 4 floors, LRAC: 1 floor / no bins)'}
              </span>
            </div>

            <div className="floor-stepper-controls">
              <button
                className="btn-floor-step"
                onClick={() => {
                  const maxFl = activeBuilding?.floors || 8
                  const next = activeFloorLevel > 1 ? activeFloorLevel - 1 : maxFl
                  handleFloorChange(next)
                }}
                title="Previous Floor"
              >
                <Icons.ChevronLeft />
                <span>Floor {activeFloorLevel > 1 ? activeFloorLevel - 1 : (activeBuilding?.floors || 8)}</span>
              </button>

              <div className="floor-stepper-pill mono-text">
                LEVEL {activeFloorLevel} / {activeBuilding?.floors || 8}
              </div>

              <button
                className="btn-floor-step"
                onClick={() => {
                  const maxFl = activeBuilding?.floors || 8
                  const next = activeFloorLevel < maxFl ? activeFloorLevel + 1 : 1
                  handleFloorChange(next)
                }}
                title="Next Floor"
              >
                <span>Floor {activeFloorLevel < (activeBuilding?.floors || 8) ? activeFloorLevel + 1 : 1}</span>
                <Icons.ChevronRight />
              </button>
            </div>
          </div>

          {/* 3D EXPLODED FLOOR STACK INSPECTOR (IF TOGGLED OR ACTIVE) */}
          {show3DStack && (
            <div className="floor-stack-panel-3d">
              <div className="stack-header-row">
                <div>
                  <span className="panel-pretitle mono-text">MULTI-TIER ELEVATION VIEW</span>
                  <h4 className="stack-title">
                    {activeBuilding ? `${activeBuilding.name} 3D Exploded Floor Stack` : 'CIT-U Campus Multi-Floor Tiers'}
                  </h4>
                </div>
                <span className="panel-badge mono-text">CLICK ANY FLOOR TO ACTIVATE PINS</span>
              </div>

              <div className="stack-plates-container">
                {availableFloors.slice().reverse().map((fl) => {
                  const floorPins = campusMapData.pins.filter((p) =>
                    p.floor === fl && (selectedMapBuilding === 'ALL' || p.buildingId === selectedMapBuilding)
                  )
                  const isCurrent = activeFloorLevel === fl
                  return (
                    <div
                      key={fl}
                      className={`floor-plate-3d ${isCurrent ? 'active' : ''}`}
                      onClick={() => handleFloorChange(fl)}
                    >
                      <div className="plate-level-tag mono-text">
                        <span className="plate-num">LEVEL {fl}</span>
                        <span className="plate-pin-count">{floorPins.length} PINS</span>
                      </div>

                      <div className="plate-pins-preview">
                        {floorPins.length > 0 ? (
                          floorPins.map((p) => (
                            <div
                              key={p.id}
                              className="plate-pin-chip"
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedMapBin(p)
                              }}
                              title={`Inspect ${p.name}`}
                            >
                              <span className="plate-pin-dot"></span>
                              <span className="mono-text">Pin {p.pinIdx}</span>
                            </div>
                          ))
                        ) : (
                          <span className="mono-text" style={{ fontSize: '11px', color: '#94a3b8', fontStyle: 'italic' }}>
                            No garbage bins on this level
                          </span>
                        )}
                      </div>

                      <button
                        className="btn-inspect-floor"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleFloorChange(fl)
                        }}
                      >
                        {isCurrent ? 'Active Level' : 'Switch to Floor'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* MAP CANVAS & INTERACTIVE 3D/2D BLUEPRINT */}
          <div className={`map-canvas-card ${mapViewMode.toLowerCase()}-mode`}>
            <div className="map-canvas-header">
              <div className="map-title-row">
                <span className="panel-pretitle mono-text">
                  {mapViewMode === '3D' ? '3D ISOMETRIC ARCHITECTURAL MODEL' : '2D CAD BLUEPRINT'} // FLOOR {activeFloorLevel}
                </span>
                <h3 className="panel-title">CIT-U Campus Waste Infrastructure Map</h3>
              </div>
              <div className="map-canvas-legend">
                <div className="legend-indicator">
                  <span className="legend-red-box"></span>
                  <span className="mono-text">Red Box Pin = Waste Can Location (Click for Photo)</span>
                </div>
                <div className="legend-indicator">
                  <span className="legend-bldg-border"></span>
                  <span className="mono-text">Building Envelope (BuildingFormat.pdf)</span>
                </div>
              </div>
            </div>

            <div className="campus-map-interactive-viewport">
              <svg
                viewBox="0 0 1000 600"
                className={`campus-blueprint-svg ${mapViewMode === '3D' ? 'svg-3d-view' : 'svg-2d-view'}`}
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.8" opacity="0.6" />
                  </pattern>
                  <pattern id="grid-3d" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.7" opacity="0.4" />
                    <circle cx="20" cy="20" r="1" fill="#cbd5e1" opacity="0.5" />
                  </pattern>
                  <filter id="box-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#dc2626" floodOpacity="0.4" />
                  </filter>
                  <filter id="box-glow-crit" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#ef4444" floodOpacity="0.8" />
                  </filter>
                  <filter id="plaque-shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.3" />
                  </filter>

                  {/* Building Roof Gradients */}
                  <linearGradient id="grad-allied-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#f0fdfa" />
                  </linearGradient>
                  <linearGradient id="grad-allied-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ccfbf1" />
                    <stop offset="100%" stopColor="#99f6e4" />
                  </linearGradient>

                  <linearGradient id="grad-me-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#fffbeb" />
                  </linearGradient>
                  <linearGradient id="grad-me-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fef3c7" />
                    <stop offset="100%" stopColor="#fde68a" />
                  </linearGradient>

                  <linearGradient id="grad-rtl-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#f0f9ff" />
                  </linearGradient>
                  <linearGradient id="grad-rtl-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e0f2fe" />
                    <stop offset="100%" stopColor="#bae6fd" />
                  </linearGradient>
                  <linearGradient id="grad-rtl-atrium" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#0369a1" stopOpacity="0.22" />
                  </linearGradient>

                  <linearGradient id="grad-nge-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#fff7ed" />
                  </linearGradient>
                  <linearGradient id="grad-nge-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffedd5" />
                    <stop offset="100%" stopColor="#fed7aa" />
                  </linearGradient>

                  <linearGradient id="grad-lrac-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#fefce8" />
                  </linearGradient>
                  <linearGradient id="grad-lrac-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fef08a" />
                    <stop offset="100%" stopColor="#fde047" />
                  </linearGradient>

                  <linearGradient id="grad-gle-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#fdf2f4" />
                  </linearGradient>
                  <linearGradient id="grad-gle-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffe4e6" />
                    <stop offset="100%" stopColor="#fecdd3" />
                  </linearGradient>

                  <linearGradient id="grad-acad-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#f8fafc" />
                  </linearGradient>
                  <linearGradient id="grad-acad-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#cbd5e1" />
                  </linearGradient>
                </defs>

                {/* Blueprint background grid */}
                <rect width="1000" height="600" fill={mapViewMode === '3D' ? 'url(#grid-3d)' : 'url(#grid)'} />

                {/* Buildings from BuildingFormat.pdf with Unique Architectural Design */}
                {campusMapData.buildings.map((bldg) => {
                  const isSelected = selectedMapBuilding === bldg.id
                  const isHovered = hoveredBuilding === bldg.id
                  const bldgFloorPins = campusMapData.pins.filter(
                    (p) => p.buildingId === bldg.id && p.floor === activeFloorLevel
                  )
                  const dx = bldg.theme.extrudeDx || 14
                  const dy = bldg.theme.extrudeDy || -12
                  const roofFill = mapViewMode === '3D' ? `url(#${bldg.theme.gradientId}-roof)` : bldg.theme.light
                  const wallFill = `url(#${bldg.theme.gradientId}-wall)`

                  // Custom architectural plaque coordinates for each building
                  let px, py, pw, ph, isCompact = false
                  if (bldg.id === 'ALLIED') { px = 86; py = 42; pw = 84; ph = 24; }
                  else if (bldg.id === 'ME') { px = 506; py = 42; pw = 68; ph = 24; }
                  else if (bldg.id === 'RTL') { px = 304; py = 398; pw = 72; ph = 24; }
                  else if (bldg.id === 'NGE') { px = 30; py = 438; pw = 74; ph = 24; }
                  else if (bldg.id === 'LRAC') { px = 509; py = 198; pw = 72; ph = 24; }
                  else if (bldg.id === 'GLE') { px = 465; py = 528; pw = 74; ph = 24; }
                  else if (bldg.id === 'ACAD') { px = 770; py = 355; pw = 78; ph = 24; }

                  return (
                    <g
                      key={bldg.id}
                      className={`bldg-group ${mapViewMode === '3D' ? 'bldg-group-3d' : 'bldg-group-2d'} ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`}
                      onClick={() => handleSelectBuildingFromMap(bldg.id)}
                      onMouseEnter={() => setHoveredBuilding(bldg.id)}
                      onMouseLeave={() => setHoveredBuilding(null)}
                      style={{ cursor: 'pointer' }}
                    >
                      {/* --- 3D ISOMETRIC EXTRUSION LAYERS --- */}
                      {mapViewMode === '3D' && (
                        <>
                          {/* 3D Ground Drop Shadow */}
                          <rect
                            x={bldg.rect.x + 8}
                            y={bldg.rect.y + 12}
                            width={bldg.rect.width + 10}
                            height={bldg.rect.height + 10}
                            rx={bldg.id === 'RTL' ? '28' : '8'}
                            className="bldg-3d-ground-shadow"
                          />

                          {/* 3D Extruded Top Roof Wall */}
                          <polygon
                            points={`${bldg.rect.x},${bldg.rect.y} ${bldg.rect.x + dx},${bldg.rect.y + dy} ${bldg.rect.x + bldg.rect.width + dx},${bldg.rect.y + dy} ${bldg.rect.x + bldg.rect.width},${bldg.rect.y}`}
                            className="bldg-3d-wall-top"
                            fill={wallFill}
                            stroke={bldg.theme.border}
                            strokeWidth="1.2"
                          />

                          {/* 3D Extruded Right Facade Wall */}
                          <polygon
                            points={`${bldg.rect.x + bldg.rect.width},${bldg.rect.y} ${bldg.rect.x + bldg.rect.width + dx},${bldg.rect.y + dy} ${bldg.rect.x + bldg.rect.width + dx},${bldg.rect.y + bldg.rect.height + dy} ${bldg.rect.x + bldg.rect.width},${bldg.rect.y + bldg.rect.height}`}
                            className="bldg-3d-wall-right"
                            fill={wallFill}
                            stroke={bldg.theme.border}
                            strokeWidth="1.2"
                          />

                          {/* 3D Inner Courtyard Recessed Depth Walls for RTL Hollow Space */}
                          {bldg.id === 'RTL' && bldg.innerRect && (
                            <>
                              <polygon
                                points={`${bldg.innerRect.x},${bldg.innerRect.y + bldg.innerRect.height} ${bldg.innerRect.x + dx * 0.4},${bldg.innerRect.y + bldg.innerRect.height + dy * 0.4} ${bldg.innerRect.x + bldg.innerRect.width + dx * 0.4},${bldg.innerRect.y + bldg.innerRect.height + dy * 0.4} ${bldg.innerRect.x + bldg.innerRect.width},${bldg.innerRect.y + bldg.innerRect.height}`}
                                fill="#7dd3fc"
                                stroke="#0369a1"
                                strokeWidth="1"
                                opacity="0.85"
                              />
                              <polygon
                                points={`${bldg.innerRect.x},${bldg.innerRect.y} ${bldg.innerRect.x + dx * 0.4},${bldg.innerRect.y + dy * 0.4} ${bldg.innerRect.x + dx * 0.4},${bldg.innerRect.y + bldg.innerRect.height + dy * 0.4} ${bldg.innerRect.x},${bldg.innerRect.y + bldg.innerRect.height}`}
                                fill="#bae6fd"
                                stroke="#0369a1"
                                strokeWidth="1"
                                opacity="0.85"
                              />
                            </>
                          )}

                          {/* 3D Glowing Floor Level Lines on Right Wall */}
                          {Array.from({ length: bldg.floors - 1 }, (_, i) => i + 1).map((flNum) => {
                            const stepY = (bldg.rect.height / bldg.floors) * flNum
                            const yStart = bldg.rect.y + stepY
                            return (
                              <line
                                key={flNum}
                                x1={bldg.rect.x + bldg.rect.width}
                                y1={yStart}
                                x2={bldg.rect.x + bldg.rect.width + dx}
                                y2={yStart + dy}
                                stroke={bldg.theme.primary}
                                strokeWidth={activeFloorLevel === flNum ? 2.5 : 1.2}
                                className={`bldg-3d-floor-line ${activeFloorLevel === flNum ? 'active-glow' : ''}`}
                              />
                            )
                          })}
                        </>
                      )}

                      {/* Main Building Envelope: RTL is a Circle Square (Squircle) with Hollow Center Space */}
                      {bldg.id === 'RTL' && bldg.innerRect ? (
                        <path
                          d={`
                            M ${bldg.rect.x + 28},${bldg.rect.y}
                            h ${bldg.rect.width - 56}
                            a 28 28 0 0 1 28,28
                            v ${bldg.rect.height - 56}
                            a 28 28 0 0 1 -28,28
                            h -${bldg.rect.width - 56}
                            a 28 28 0 0 1 -28,-28
                            v -${bldg.rect.height - 56}
                            a 28 28 0 0 1 28,-28
                            Z
                            M ${bldg.innerRect.x + 16},${bldg.innerRect.y}
                            h ${bldg.innerRect.width - 32}
                            a 16 16 0 0 1 16,16
                            v ${bldg.innerRect.height - 32}
                            a 16 16 0 0 1 -16,16
                            h -${bldg.innerRect.width - 32}
                            a 16 16 0 0 1 -16,-16
                            v -${bldg.innerRect.height - 32}
                            a 16 16 0 0 1 16,-16
                            Z
                          `}
                          fill={roofFill}
                          fillRule="evenodd"
                          stroke={bldg.theme.border}
                          strokeWidth={mapViewMode === '3D' ? '2.4' : '2'}
                          className={`bldg-outer-rect ${mapViewMode === '3D' ? 'rect-3d-roof' : ''}`}
                        />
                      ) : (
                        <rect
                          x={bldg.rect.x}
                          y={bldg.rect.y}
                          width={bldg.rect.width}
                          height={bldg.rect.height}
                          rx={mapViewMode === '3D' ? '6' : '0'}
                          fill={roofFill}
                          stroke={bldg.theme.border}
                          strokeWidth={mapViewMode === '3D' ? '2.4' : '2'}
                          className={`bldg-outer-rect ${mapViewMode === '3D' ? 'rect-3d-roof' : ''}`}
                        />
                      )}

                      {/* 3D Floor Divider Lines across Main Roof / Facade */}
                      {mapViewMode === '3D' && Array.from({ length: bldg.floors - 1 }, (_, i) => i + 1).map((flNum) => {
                        const stepY = (bldg.rect.height / bldg.floors) * flNum
                        if (bldg.id === 'RTL' && bldg.innerRect) {
                          return (
                            <g key={flNum}>
                              <line
                                x1={bldg.rect.x}
                                y1={bldg.rect.y + stepY}
                                x2={bldg.innerRect.x}
                                y2={bldg.rect.y + stepY}
                                stroke={bldg.theme.primary}
                                strokeOpacity={activeFloorLevel === flNum ? '1' : '0.25'}
                                strokeWidth={activeFloorLevel === flNum ? '2.5' : '1'}
                                className={`bldg-floor-divider-line ${activeFloorLevel === flNum ? 'floor-line-active' : ''}`}
                              />
                              <line
                                x1={bldg.innerRect.x + bldg.innerRect.width}
                                y1={bldg.rect.y + stepY}
                                x2={bldg.rect.x + bldg.rect.width}
                                y2={bldg.rect.y + stepY}
                                stroke={bldg.theme.primary}
                                strokeOpacity={activeFloorLevel === flNum ? '1' : '0.25'}
                                strokeWidth={activeFloorLevel === flNum ? '2.5' : '1'}
                                className={`bldg-floor-divider-line ${activeFloorLevel === flNum ? 'floor-line-active' : ''}`}
                              />
                            </g>
                          )
                        }
                        return (
                          <line
                            key={flNum}
                            x1={bldg.rect.x}
                            y1={bldg.rect.y + stepY}
                            x2={bldg.rect.x + bldg.rect.width}
                            y2={bldg.rect.y + stepY}
                            stroke={bldg.theme.primary}
                            strokeOpacity={activeFloorLevel === flNum ? '1' : '0.25'}
                            strokeWidth={activeFloorLevel === flNum ? '2.5' : '1'}
                            className={`bldg-floor-divider-line ${activeFloorLevel === flNum ? 'floor-line-active' : ''}`}
                          />
                        )
                      })}

                      {/* --- UNIQUE ARCHITECTURAL FEATURES PER BUILDING --- */}

                      {/* 1. ALLIED: Medical Cross Emblem & Teal Ribbon Trim */}
                      {bldg.id === 'ALLIED' && (
                        <g pointerEvents="none">
                          {/* Medical Cross Crest on Upper Left */}
                          <g transform={`translate(${bldg.rect.x + 12}, ${bldg.rect.y + 10})`}>
                            <rect width="20" height="20" rx="4" fill="#0d9488" />
                            <rect x="8" y="4" width="4" height="12" rx="1" fill="#ffffff" />
                            <rect x="4" y="8" width="12" height="4" rx="1" fill="#ffffff" />
                          </g>
                          {/* Modern corridor canopy strip */}
                          <line
                            x1={bldg.rect.x + 40}
                            y1={bldg.rect.y + 36}
                            x2={bldg.rect.x + bldg.rect.width - 20}
                            y2={bldg.rect.y + 36}
                            stroke="#0d9488"
                            strokeWidth="2"
                            strokeDasharray="8 4"
                            opacity="0.6"
                          />
                        </g>
                      )}

                      {/* 2. ME: Industrial Machine Louvers & HVAC Chillers */}
                      {bldg.id === 'ME' && (
                        <g pointerEvents="none">
                          {/* HVAC Machine Chiller Unit 1 */}
                          <g transform={`translate(${bldg.rect.x + 20}, ${bldg.rect.y + 10})`}>
                            <rect width="36" height="20" rx="3" fill="#334155" stroke="#b45309" strokeWidth="1" />
                            <line x1="6" y1="6" x2="30" y2="6" stroke="#94a3b8" strokeWidth="1.2" />
                            <line x1="6" y1="10" x2="30" y2="10" stroke="#94a3b8" strokeWidth="1.2" />
                            <line x1="6" y1="14" x2="30" y2="14" stroke="#94a3b8" strokeWidth="1.2" />
                          </g>
                          {/* HVAC Machine Chiller Unit 2 */}
                          <g transform={`translate(${bldg.rect.x + bldg.rect.width - 60}, ${bldg.rect.y + 10})`}>
                            <rect width="36" height="20" rx="3" fill="#334155" stroke="#b45309" strokeWidth="1" />
                            <line x1="6" y1="6" x2="30" y2="6" stroke="#94a3b8" strokeWidth="1.2" />
                            <line x1="6" y1="10" x2="30" y2="10" stroke="#94a3b8" strokeWidth="1.2" />
                            <line x1="6" y1="14" x2="30" y2="14" stroke="#94a3b8" strokeWidth="1.2" />
                          </g>
                        </g>
                      )}

                      {/* 3. RTL: Circle Square Building with Hollow Central Courtyard */}
                      {bldg.id === 'RTL' && bldg.innerRect && (
                        <g pointerEvents="none">
                          {/* Central Tech Courtyard Base (Open Space Ground) */}
                          <rect
                            x={bldg.innerRect.x}
                            y={bldg.innerRect.y}
                            width={bldg.innerRect.width}
                            height={bldg.innerRect.height}
                            rx="16"
                            fill="url(#grad-rtl-atrium)"
                            stroke="#0284c7"
                            strokeWidth="1.6"
                            strokeDasharray={mapViewMode === '3D' ? '6 3' : 'none'}
                          />
                          {/* Courtyard Concentric Circular Fountain & Innovation Plaza */}
                          <circle
                            cx={bldg.innerRect.x + bldg.innerRect.width / 2}
                            cy={bldg.innerRect.y + bldg.innerRect.height / 2}
                            r="34"
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="1"
                            strokeDasharray="4 3"
                            opacity="0.8"
                          />
                          <circle
                            cx={bldg.innerRect.x + bldg.innerRect.width / 2}
                            cy={bldg.innerRect.y + bldg.innerRect.height / 2}
                            r="22"
                            fill="#e0f2fe"
                            stroke="#0284c7"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx={bldg.innerRect.x + bldg.innerRect.width / 2}
                            cy={bldg.innerRect.y + bldg.innerRect.height / 2}
                            r="12"
                            fill="#38bdf8"
                            stroke="#0369a1"
                            strokeWidth="1.2"
                          />
                          <circle
                            cx={bldg.innerRect.x + bldg.innerRect.width / 2}
                            cy={bldg.innerRect.y + bldg.innerRect.height / 2}
                            r="5"
                            fill="#0284c7"
                          />

                          {/* Cross-corridor Courtyard Garden Walkways */}
                          <line
                            x1={bldg.innerRect.x}
                            y1={bldg.innerRect.y + bldg.innerRect.height / 2}
                            x2={bldg.innerRect.x + bldg.innerRect.width / 2 - 22}
                            y2={bldg.innerRect.y + bldg.innerRect.height / 2}
                            stroke="#0284c7"
                            strokeWidth="2"
                            strokeDasharray="3 2"
                          />
                          <line
                            x1={bldg.innerRect.x + bldg.innerRect.width / 2 + 22}
                            y1={bldg.innerRect.y + bldg.innerRect.height / 2}
                            x2={bldg.innerRect.x + bldg.innerRect.width}
                            y2={bldg.innerRect.y + bldg.innerRect.height / 2}
                            stroke="#0284c7"
                            strokeWidth="2"
                            strokeDasharray="3 2"
                          />
                          <line
                            x1={bldg.innerRect.x + bldg.innerRect.width / 2}
                            y1={bldg.innerRect.y}
                            x2={bldg.innerRect.x + bldg.innerRect.width / 2}
                            y2={bldg.innerRect.y + bldg.innerRect.height / 2 - 22}
                            stroke="#0284c7"
                            strokeWidth="2"
                            strokeDasharray="3 2"
                          />
                          <line
                            x1={bldg.innerRect.x + bldg.innerRect.width / 2}
                            y1={bldg.innerRect.y + bldg.innerRect.height / 2 + 22}
                            x2={bldg.innerRect.x + bldg.innerRect.width / 2}
                            y2={bldg.innerRect.y + bldg.innerRect.height}
                            stroke="#0284c7"
                            strokeWidth="2"
                            strokeDasharray="3 2"
                          />

                          {/* Open Atrium Typography */}
                          {/* RTL Center Courtyard Label */}
                          <text
                            x={bldg.innerRect.x + bldg.innerRect.width / 2}
                            y={bldg.innerRect.y + 24}
                            fill="#0369a1"
                            fontSize="8"
                            fontWeight="800"
                            textAnchor="middle"
                            fontFamily="var(--font-mono)"
                            letterSpacing="0.6px"
                          >
                            RTL COURTYARD
                          </text>
                        </g>
                      )}

                      {/* 4. NGE: Architecture Drafting Bay & Cantilever Trusses */}
                      {bldg.id === 'NGE' && (
                        <g pointerEvents="none">
                          {bldg.innerRect && (
                            <rect
                              x={bldg.innerRect.x}
                              y={bldg.innerRect.y}
                              width={bldg.innerRect.width}
                              height={bldg.innerRect.height}
                              rx="3"
                              fill="#fff7ed"
                              stroke="#ea580c"
                              strokeWidth="1.5"
                            />
                          )}
                          {/* Geometric Truss Cross-Braces */}
                          <line x1={bldg.rect.x + 10} y1={bldg.rect.y + 10} x2={bldg.rect.x + 35} y2={bldg.rect.y + 35} stroke="#ea580c" strokeWidth="1.5" strokeOpacity="0.7" />
                          <line x1={bldg.rect.x + 35} y1={bldg.rect.y + 10} x2={bldg.rect.x + 10} y2={bldg.rect.y + 35} stroke="#ea580c" strokeWidth="1.5" strokeOpacity="0.7" />
                          <line x1={bldg.rect.x + 135} y1={bldg.rect.y + 65} x2={bldg.rect.x + 160} y2={bldg.rect.y + 90} stroke="#ea580c" strokeWidth="1.5" strokeOpacity="0.7" />
                          <line x1={bldg.rect.x + 160} y1={bldg.rect.y + 65} x2={bldg.rect.x + 135} y2={bldg.rect.y + 90} stroke="#ea580c" strokeWidth="1.5" strokeOpacity="0.7" />
                        </g>
                      )}

                      {/* 5. LRAC: Central Library Circular Reading Dome */}
                      {bldg.id === 'LRAC' && (
                        <g pointerEvents="none">
                          {/* Concentric Golden Dome Rings */}
                          <circle cx={bldg.rect.x + bldg.rect.width / 2} cy={bldg.rect.y + 120} r="22" fill="#fefce8" stroke="#b8963e" strokeWidth="2" />
                          <circle cx={bldg.rect.x + bldg.rect.width / 2} cy={bldg.rect.y + 120} r="14" fill="#fef08a" stroke="#854d0e" strokeWidth="1.5" />
                          <circle cx={bldg.rect.x + bldg.rect.width / 2} cy={bldg.rect.y + 120} r="6" fill="#854d0e" />
                          {/* Radiant Glass Ribs */}
                          <line x1={bldg.rect.x + bldg.rect.width / 2 - 22} y1={bldg.rect.y + 120} x2={bldg.rect.x + bldg.rect.width / 2 + 22} y2={bldg.rect.y + 120} stroke="#b8963e" strokeWidth="1.2" />
                          <line x1={bldg.rect.x + bldg.rect.width / 2} y1={bldg.rect.y + 120 - 22} x2={bldg.rect.x + bldg.rect.width / 2} y2={bldg.rect.y + 120 + 22} stroke="#b8963e" strokeWidth="1.2" />
                        </g>
                      )}

                      {/* 6. GLE: Solar Panel Array & Executive Helipad Emblem */}
                      {bldg.id === 'GLE' && (
                        <g pointerEvents="none">
                          {/* Solar Panel Cells (Left Bank) */}
                          <g transform={`translate(${bldg.rect.x + 18}, ${bldg.rect.y + 10})`}>
                            <rect width="52" height="24" rx="2" fill="#0f172a" stroke="#0284c7" strokeWidth="1" />
                            <line x1="17" y1="0" x2="17" y2="24" stroke="#38bdf8" strokeWidth="0.8" />
                            <line x1="35" y1="0" x2="35" y2="24" stroke="#38bdf8" strokeWidth="0.8" />
                            <line x1="0" y1="12" x2="52" y2="12" stroke="#38bdf8" strokeWidth="0.8" />
                          </g>

                          {/* Executive Helipad / Crown Emblem (Center) */}
                          <g transform={`translate(${bldg.rect.x + bldg.rect.width / 2 - 16}, ${bldg.rect.y + 10})`}>
                            <circle cx="16" cy="12" r="14" fill="#722f37" stroke="#b8963e" strokeWidth="1.8" />
                            <circle cx="16" cy="12" r="11" fill="none" stroke="#ffffff" strokeWidth="0.8" strokeDasharray="3 2" />
                            <text x="16" y="16" fill="#ffffff" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Inter, sans-serif">H</text>
                          </g>

                          {/* Solar Panel Cells (Right Bank) */}
                          <g transform={`translate(${bldg.rect.x + bldg.rect.width - 70}, ${bldg.rect.y + 10})`}>
                            <rect width="52" height="24" rx="2" fill="#0f172a" stroke="#0284c7" strokeWidth="1" />
                            <line x1="17" y1="0" x2="17" y2="24" stroke="#38bdf8" strokeWidth="0.8" />
                            <line x1="35" y1="0" x2="35" y2="24" stroke="#38bdf8" strokeWidth="0.8" />
                            <line x1="0" y1="12" x2="52" y2="12" stroke="#38bdf8" strokeWidth="0.8" />
                          </g>
                        </g>
                      )}

                      {/* 7. ACAD: Sun-Shading Louvers */}
                      {bldg.id === 'ACAD' && (
                        <g pointerEvents="none">
                          <g transform={`translate(${bldg.rect.x + bldg.rect.width - 16}, ${bldg.rect.y + 60})`}>
                            {Array.from({ length: 6 }).map((_, li) => (
                              <line
                                key={li}
                                x1="0"
                                y1={li * 20}
                                x2="10"
                                y2={li * 20 + 8}
                                stroke="#475569"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                            ))}
                          </g>
                        </g>
                      )}

                      {/* --- CUSTOM ARCHITECTURAL SIGNAGE PLAQUE (STICKING WITH SHORT CODES) --- */}
                      <g className="bldg-signage-plaque" filter="url(#plaque-shadow)">
                        {/* Plaque Background Plate */}
                        <rect
                          x={px}
                          y={py}
                          width={pw}
                          height={ph}
                          rx="5"
                          fill="rgba(15, 23, 42, 0.94)"
                          stroke={bldg.theme.primary}
                          strokeWidth="1.2"
                        />
                        {/* Left Theme Stripe */}
                        <rect
                          x={px}
                          y={py}
                          width="3.5"
                          height={ph}
                          rx="1.5"
                          fill={bldg.theme.primary}
                        />

                        {/* Building Name: NGE, RTL, GLE, ALLIED, ME, ACAD, LRAC */}
                        <text
                          x={px + 9}
                          y={py + ph / 2 + 3.8}
                          fill="#ffffff"
                          fontSize="10"
                          fontWeight="900"
                          fontFamily="var(--font-mono)"
                          letterSpacing="0.6px"
                        >
                          {bldg.shortName}
                        </text>

                        {/* Floor Count Tag */}
                        <text
                          x={px + pw - 7}
                          y={py + ph / 2 + 3.5}
                          fill="#94a3b8"
                          fontSize="8"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          textAnchor="end"
                        >
                          {bldg.floors}F
                        </text>
                      </g>
                    </g>
                  )
                })}

                {/* GARBAGE CAN PINS (CLEAN RED BOX PIN WITHOUT GARBAGE CLUTTER) */}
                {/* Renders the pins for activeFloorLevel, with exact same placement pattern on each floor */}
                {canvasMapPins.map((pin) => {
                  const isHovered = hoveredPin?.id === pin.id
                  const isSelected = selectedMapBin?.id === pin.id

                  return (
                    <g
                      key={pin.id}
                      className={`map-pin-anchor ${isHovered ? 'hovered' : ''} ${isSelected ? 'selected' : ''}`}
                      onClick={() => setSelectedMapBin(pin)}
                      onMouseEnter={() => setHoveredPin(pin)}
                      onMouseLeave={() => setHoveredPin(null)}
                      style={{ cursor: 'pointer' }}
                    >
                      {/* Solid Red Box Pin Marker (Clean red box pin, NO garbage icon, purely pin location) */}
                      <rect
                        x={pin.x}
                        y={pin.y}
                        width={pin.w}
                        height={pin.h}
                        rx="4"
                        className="pin-red-box"
                        filter="url(#box-glow)"
                      />

                      {/* Clean luminous center pin beacon dot */}
                      <circle
                        cx={pin.x + pin.w / 2}
                        cy={pin.y + pin.h / 2}
                        r="4.5"
                        fill="#ffffff"
                        className="pin-center-dot"
                      />
                      <circle
                        cx={pin.x + pin.w / 2}
                        cy={pin.y + pin.h / 2}
                        r="2.2"
                        fill="#dc2626"
                      />

                      {/* Clean Pin Number Tag */}
                      <g transform={`translate(${pin.x + pin.w / 2}, ${pin.y + pin.h + 12})`}>
                        <rect
                          x="-14"
                          y="-7"
                          width="28"
                          height="14"
                          rx="3"
                          className="pin-tag-bg"
                        />
                        <text
                          x="0"
                          y="3.5"
                          className="pin-tag-text mono-text"
                          textAnchor="middle"
                        >
                          P{pin.pinIdx}
                        </text>
                      </g>
                    </g>
                  )
                })}
              </svg>

              {/* Floating Tooltip when hovering a pin */}
              {hoveredPin && (
                <div
                  className="pin-hover-tooltip"
                  style={{
                    left: `${(hoveredPin.x / 1000) * 100}%`,
                    top: `${(hoveredPin.y / 600) * 100}%`,
                  }}
                >
                  <div className="tooltip-thumb-row">
                    <img
                      src={imgActualBins}
                      alt={hoveredPin.name}
                      className="tooltip-thumb"
                    />
                    <div>
                      <span className="tooltip-id mono-text">{hoveredPin.id}</span>
                      <h5 className="tooltip-name">{hoveredPin.name}</h5>
                    </div>
                  </div>
                  <div className="tooltip-meta-row">
                    <span className="tooltip-loc">{hoveredPin.wing}</span>
                  </div>
                  <div className="tooltip-action-hint">Click pin to view verified bin photo</div>
                </div>
              )}
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------
          GARBAGE CAN PHOTO & PIN LOCATION MODAL (NO DATA, JUST LOCATION & PHOTO)
      ------------------------------------------------------------- */}
      {selectedMapBin && (
        <div className="sys-modal-backdrop" onClick={() => setSelectedMapBin(null)}>
          <div className="sys-modal-card bin-photo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <div>
                <div className="modal-pretitle-row">
                  <span className="modal-pretitle mono-text">CIT-U GARBAGE BIN PIN LOCATION // {selectedMapBin.id}</span>
                </div>
                <h3 className="modal-title">{selectedMapBin.name}</h3>
              </div>
              <button
                className="modal-close"
                onClick={() => setSelectedMapBin(null)}
                title="Close"
              >
                ✕
              </button>
            </div>

            <div className="bin-modal-body-grid">
              {/* LEFT COLUMN: REAL PHOTO VIEW */}
              <div className="bin-modal-photo-column">
                <div className="bin-photo-container" onClick={() => setIsPhotoZoomed(true)}>
                  <img
                    src={imgActualBins}
                    alt={selectedMapBin.name}
                    className="bin-inspection-img"
                  />
                  <div className="photo-overlay-watermark">
                    <span className="watermark-tag mono-text">CIT-U BIN STATION // VERIFIED PHOTO</span>
                  </div>
                  <button
                    className="btn-photo-expand"
                    onClick={(e) => {
                      e.stopPropagation()
                      setIsPhotoZoomed(true)
                    }}
                    title="Expand Photo"
                  >
                    <Icons.Maximize2 />
                    <span>Click to Zoom</span>
                  </button>
                </div>

                <div className="bin-photo-caption">
                  <div className="caption-header">
                    <Icons.Info />
                    <strong>CIT-U 4-Compartment Waste Station</strong>
                  </div>
                  <p className="caption-text">
                    Actual photograph of official CIT-U 4-stream color-coded rolling bins (Green: Biodegradable, Black: Residuals, Red: Recyclables with CIT-U Seal, Yellow: Special). Stationed on the corridor balcony.
                  </p>
                </div>

                <div className="bin-modal-nav-row">
                  <button className="btn-nav-pin" onClick={handlePrevMapBin}>
                    <Icons.ChevronLeft />
                    <span>Previous</span>
                  </button>
                  <span className="nav-pin-counter mono-text">
                    {filteredMapPins.findIndex((p) => p.id === selectedMapBin.id) + 1} of {filteredMapPins.length}
                  </span>
                  <button className="btn-nav-pin" onClick={handleNextMapBin}>
                    <span>Next</span>
                    <Icons.ChevronRight />
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: PIN LOCATION DETAILS ONLY (NO SENSOR DATA) */}
              <div className="bin-modal-info-column">
                <div className="info-block location-block">
                  <h5 className="info-heading">PIN LOCATION DETAILS</h5>
                  <div className="info-keyval-grid">
                    <div className="keyval-item">
                      <span className="keyval-label">BUILDING:</span>
                      <strong className="keyval-val text-primary">{selectedMapBin.buildingName}</strong>
                    </div>
                    <div className="keyval-item">
                      <span className="keyval-label">FLOOR LEVEL:</span>
                      <strong className="keyval-val mono-text">Floor {selectedMapBin.floor} of {campusMapData.buildings.find(b => b.id === selectedMapBin.buildingId)?.floors || 1}</strong>
                    </div>
                    <div className="keyval-item full-width">
                      <span className="keyval-label">CORRIDOR / WING:</span>
                      <span className="keyval-val font-semibold">{selectedMapBin.wing}</span>
                    </div>
                    <div className="keyval-item full-width">
                      <span className="keyval-label">FORMAT PLACEMENT:</span>
                      <span className="keyval-val">BuildingFormat.pdf Placement (Same pattern on every floor)</span>
                    </div>
                  </div>
                </div>

                {/* ACTIONS ROW */}
                <div className="bin-modal-actions">
                  <button
                    className="btn-sys primary full-width"
                    onClick={() => setSelectedMapBin(null)}
                  >
                    <span>Back to Campus Map</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX FULL-SCREEN PHOTO ZOOM MODAL */}
      {isPhotoZoomed && selectedMapBin && (
        <div className="photo-lightbox-backdrop" onClick={() => setIsPhotoZoomed(false)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={binImageMap[selectedMapBin.imageType] || imgActualBins}
              alt={selectedMapBin.name}
              className="lightbox-full-img"
            />
            <div className="lightbox-bar">
              <div>
                <span className="mono-text font-bold">{selectedMapBin.id} — {selectedMapBin.name}</span>
                <div className="lightbox-sub">{selectedMapBin.location}</div>
              </div>
              <button className="btn-sys secondary" onClick={() => setIsPhotoZoomed(false)}>
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
