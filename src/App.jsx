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
            <div className="sys-brand-row">
              <span className="sys-title">CIT UNIVERSITY</span>
              <span style={{ fontSize: '0.6rem', fontFamily: 'var(--font-mono)', color: 'rgba(201,164,74,0.7)', fontWeight: 700, letterSpacing: '0.15em', background: 'rgba(201,164,74,0.1)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(201,164,74,0.2)' }}>CEBU</span>
            </div>
            <span className="sys-engine-tag">CAMPUS WASTE &amp; GARBAGE BIN PIN LOCATOR SYSTEM</span>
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
                  {mapViewMode === '3D' ? '⬡  3D ISOMETRIC ARCHITECTURAL MODEL' : '▦  2D CAD BLUEPRINT'} &nbsp;·&nbsp; FLOOR {activeFloorLevel}
                </span>
                <h3 className="panel-title">CIT-U Campus Waste Infrastructure Map</h3>
              </div>
              <div className="map-canvas-legend">
                <div className="legend-indicator">
                  <span className="legend-red-box"></span>
                  <span className="mono-text">Bin Pin — Click for Photo</span>
                </div>
                <div className="legend-indicator">
                  <span className="legend-bldg-border"></span>
                  <span className="mono-text">Building Envelope</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.72rem', color: 'rgba(201,164,74,0.8)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                  <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: 'rgba(201,164,74,0.6)', boxShadow: '0 0 6px rgba(201,164,74,0.6)' }}></span>
                  ACTIVE FLOOR {activeFloorLevel}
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
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="0.8" />
                  </pattern>
                  <pattern id="grid-3d" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.06)" strokeWidth="0.7" />
                    <circle cx="20" cy="20" r="1" fill="rgba(148,163,184,0.15)" />
                  </pattern>
                  <filter id="box-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#f43f5e" floodOpacity="0.7" />
                  </filter>
                  <filter id="box-glow-crit" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#ff1744" floodOpacity="1" />
                  </filter>
                  <filter id="plaque-shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000000" floodOpacity="0.6" />
                  </filter>
                  <filter id="bldg-glow-gold" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#c9a44a" floodOpacity="0.5" />
                  </filter>

                  {/* Building Roof Gradients - Dark architectural palette */}
                  <linearGradient id="grad-allied-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a5f" />
                    <stop offset="100%" stopColor="#0f2240" />
                  </linearGradient>
                  <linearGradient id="grad-allied-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#164e63" />
                    <stop offset="100%" stopColor="#0c4a6e" />
                  </linearGradient>

                  <linearGradient id="grad-me-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b2a14" />
                    <stop offset="100%" stopColor="#1c1407" />
                  </linearGradient>
                  <linearGradient id="grad-me-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#78350f" />
                    <stop offset="100%" stopColor="#451a03" />
                  </linearGradient>

                  <linearGradient id="grad-rtl-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="grad-rtl-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a5f" />
                    <stop offset="100%" stopColor="#0c2952" />
                  </linearGradient>
                  <linearGradient id="grad-rtl-atrium" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.3" />
                  </linearGradient>

                  <linearGradient id="grad-nge-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2d1e0f" />
                    <stop offset="100%" stopColor="#180e07" />
                  </linearGradient>
                  <linearGradient id="grad-nge-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c3316" />
                    <stop offset="100%" stopColor="#431407" />
                  </linearGradient>

                  <linearGradient id="grad-lrac-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2d2a14" />
                    <stop offset="100%" stopColor="#1a1809" />
                  </linearGradient>
                  <linearGradient id="grad-lrac-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#713f12" />
                    <stop offset="100%" stopColor="#422007" />
                  </linearGradient>

                  <linearGradient id="grad-gle-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b1218" />
                    <stop offset="100%" stopColor="#200a0e" />
                  </linearGradient>
                  <linearGradient id="grad-gle-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c1d26" />
                    <stop offset="100%" stopColor="#4c0d15" />
                  </linearGradient>

                  <linearGradient id="grad-acad-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="grad-acad-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>

                  {/* Glass sheen overlay for 3D buildings */}
                  <linearGradient id="glass-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
                    <stop offset="35%" stopColor="#ffffff" stopOpacity="0.05" />
                    <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
                  </linearGradient>
                </defs>

                {/* Blueprint background grid - invisible since CSS handles it */}
                <rect width="1000" height="600" fill="transparent" />

                {/* ===== AMBIENT BOKEH GLOW LAYER ===== */}
                <g pointerEvents="none" opacity="0.6">
                  <circle cx="80"  cy="80"  r="70" fill="none" stroke="rgba(30,58,95,0.35)"  strokeWidth="0.8" />
                  <circle cx="80"  cy="80"  r="42" fill="rgba(14,165,233,0.04)" />
                  <circle cx="920" cy="70"  r="90" fill="none" stroke="rgba(120,29,52,0.25)" strokeWidth="0.8" />
                  <circle cx="920" cy="70"  r="55" fill="rgba(244,63,94,0.03)" />
                  <circle cx="920" cy="530" r="80" fill="none" stroke="rgba(59,42,20,0.3)"  strokeWidth="0.8" />
                  <circle cx="920" cy="530" r="46" fill="rgba(201,164,74,0.04)" />
                  <circle cx="80"  cy="530" r="65" fill="none" stroke="rgba(59,18,20,0.3)"  strokeWidth="0.8" />
                  <circle cx="80"  cy="530" r="38" fill="rgba(124,29,38,0.04)" />
                  <circle cx="500" cy="300" r="120" fill="none" stroke="rgba(30,41,59,0.2)"  strokeWidth="1.2" />
                </g>

                {/* ===== CAMPUS TITLE WATERMARK ===== */}
                <g pointerEvents="none">
                  <text
                    x="500" y="580"
                    textAnchor="middle"
                    fill="rgba(148,163,184,0.12)"
                    fontSize="18"
                    fontWeight="900"
                    fontFamily="Inter, sans-serif"
                    letterSpacing="5px"
                  >
                    CEBU INSTITUTE OF TECHNOLOGY — UNIVERSITY
                  </text>
                  <text
                    x="500" y="596"
                    textAnchor="middle"
                    fill="rgba(201,164,74,0.1)"
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    letterSpacing="3px"
                  >
                    CAMPUS WASTE &amp; GARBAGE BIN PIN LOCATOR v2.0
                  </text>
                </g>

                {/* Dark Campus Ground Pathways & Landscaping */}
                <g className="campus-ground-infrastructure" pointerEvents="none">
                  {/* Subtle dark lawns */}
                  <rect x="35" y="160" width="145" height="230" rx="14" fill="rgba(20,83,45,0.12)" stroke="rgba(34,197,94,0.12)" strokeWidth="1" />
                  <rect x="610" y="180" width="105" height="135" rx="12" fill="rgba(20,83,45,0.12)" stroke="rgba(34,197,94,0.12)" strokeWidth="1" />

                  {/* Main North-South Campus Promenade */}
                  <path d="M 458,20 L 458,485" stroke="rgba(148,163,184,0.12)" strokeWidth="22" strokeLinecap="round" />
                  <path d="M 458,20 L 458,485" stroke="rgba(201,164,74,0.2)" strokeWidth="1.2" strokeDasharray="8 6" />

                  {/* East-West Concourse */}
                  <path d="M 120,412 L 820,412" stroke="rgba(148,163,184,0.12)" strokeWidth="20" strokeLinecap="round" />
                  <path d="M 120,412 L 820,412" stroke="rgba(201,164,74,0.2)" strokeWidth="1.2" strokeDasharray="8 6" />

                  {/* Inter-building walkways */}
                  <path d="M 250,110 L 250,150" stroke="rgba(148,163,184,0.1)" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 680,110 L 680,180" stroke="rgba(148,163,184,0.1)" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 458,310 L 510,310" stroke="rgba(148,163,184,0.1)" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 680,412 L 745,412" stroke="rgba(148,163,184,0.1)" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 680,520 L 745,520" stroke="rgba(148,163,184,0.1)" strokeWidth="14" strokeLinecap="round" />
                </g>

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
                  else if (bldg.id === 'RTL') { px = 228; py = 158; pw = 72; ph = 24; }
                  else if (bldg.id === 'NGE') { px = 30; py = 438; pw = 74; ph = 24; }
                  else if (bldg.id === 'LRAC') { px = 509; py = 196; pw = 72; ph = 24; }
                  else if (bldg.id === 'GLE') { px = 465; py = 528; pw = 74; ph = 24; }
                  else if (bldg.id === 'ACAD') { px = 780; py = 355; pw = 78; ph = 24; }

                  return (
                    <g
                      key={bldg.id}
                      className={`bldg-group ${mapViewMode === '3D' ? 'bldg-group-3d' : 'bldg-group-2d'} ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`}
                      onClick={() => handleSelectBuildingFromMap(bldg.id)}
                      onMouseEnter={() => setHoveredBuilding(bldg.id)}
                      onMouseLeave={() => setHoveredBuilding(null)}
                      style={{ cursor: 'pointer' }}
                    >
                      {/* === BUILDING SELECTION AMBIENT HALO GLOW === */}
                      {isSelected && (
                        <g pointerEvents="none">
                          <rect
                            x={bldg.rect.x - 16}
                            y={bldg.rect.y - 16}
                            width={bldg.rect.width + 32}
                            height={bldg.rect.height + 32}
                            rx={bldg.id === 'RTL' ? '44' : '16'}
                            fill="none"
                            stroke="rgba(201,164,74,0.22)"
                            strokeWidth="16"
                            className="bldg-selection-halo"
                          />
                          <rect
                            x={bldg.rect.x - 8}
                            y={bldg.rect.y - 8}
                            width={bldg.rect.width + 16}
                            height={bldg.rect.height + 16}
                            rx={bldg.id === 'RTL' ? '36' : '10'}
                            fill="none"
                            stroke="rgba(201,164,74,0.55)"
                            strokeWidth="1.5"
                            strokeDasharray="6 4"
                            className="bldg-selection-ring"
                          />
                        </g>
                      )}
                      {/* === BUILDING HOVER AMBIENT PULSE === */}
                      {isHovered && !isSelected && (
                        <rect
                          x={bldg.rect.x - 10}
                          y={bldg.rect.y - 10}
                          width={bldg.rect.width + 20}
                          height={bldg.rect.height + 20}
                          rx={bldg.id === 'RTL' ? '38' : '12'}
                          fill="none"
                          stroke="rgba(201,164,74,0.25)"
                          strokeWidth="8"
                          pointerEvents="none"
                          className="bldg-hover-halo"
                        />
                      )}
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

                      {/* Inner Parapet Coping Line for clean modern architectural edge */}
                      {bldg.id !== 'RTL' && (
                        <rect
                          x={bldg.rect.x + 3.5}
                          y={bldg.rect.y + 3.5}
                          width={bldg.rect.width - 7}
                          height={bldg.rect.height - 7}
                          rx={mapViewMode === '3D' ? '4' : '0'}
                          fill="none"
                          stroke={bldg.theme.primary}
                          strokeWidth="0.8"
                          strokeOpacity="0.35"
                          pointerEvents="none"
                        />
                      )}

                      {/* Subtle Architectural Glass Reflection Sheen */}
                      <rect
                        x={bldg.rect.x}
                        y={bldg.rect.y}
                        width={bldg.rect.width}
                        height={bldg.rect.height}
                        rx={bldg.id === 'RTL' ? '28' : (mapViewMode === '3D' ? '6' : '0')}
                        fill="url(#glass-sheen)"
                        pointerEvents="none"
                      />

                      {/* --- UNIQUE MODERN ARCHITECTURAL FEATURES PER BUILDING (NO EMOJIS) --- */}

                      {/* 1. ALLIED: Laboratory Ribbon Glass Skylight & Modern South Canopy */}
                      {bldg.id === 'ALLIED' && (
                        <g pointerEvents="none">
                          {/* Continuous Central Ribbon Skylight Spine */}
                          <rect
                            x={bldg.rect.x + 95}
                            y={bldg.rect.y + 12}
                            width={bldg.rect.width - 110}
                            height={14}
                            rx="3"
                            fill="rgba(14,165,233,0.25)"
                            stroke="rgba(56,189,248,0.7)"
                            strokeWidth="1"
                          />
                          {/* Fine Vertical Glass Mullions */}
                          {Array.from({ length: 9 }).map((_, mi) => (
                            <line
                              key={mi}
                              x1={bldg.rect.x + 115 + mi * 22}
                              y1={bldg.rect.y + 12}
                              x2={bldg.rect.x + 115 + mi * 22}
                              y2={bldg.rect.y + 26}
                              stroke="rgba(56,189,248,0.5)"
                              strokeWidth="0.8"
                            />
                          ))}
                          {/* Modern Entrance Portico Threshold Accent */}
                          <rect
                            x={bldg.rect.x + 150}
                            y={bldg.rect.y + bldg.rect.height - 4}
                            width={50}
                            height={4}
                            rx="2"
                            fill="rgba(56,189,248,0.7)"
                          />
                        </g>
                      )}

                      {/* 2. ME: Modern Industrial Sawtooth Skylight Monitors */}
                      {bldg.id === 'ME' && (
                        <g pointerEvents="none">
                          {/* 3 Modular Engineering Lightwell Monitors */}
                          {[0, 1, 2].map((i) => {
                            const mx = bldg.rect.x + 95 + i * 85
                            return (
                              <g key={i}>
                                <rect
                                  x={mx}
                                  y={bldg.rect.y + 12}
                                  width={68}
                                  height={15}
                                  rx="2"
                                  fill="rgba(245,158,11,0.2)"
                                  stroke="rgba(251,191,36,0.6)"
                                  strokeWidth="1"
                                />
                                <line x1={mx + 17} y1={bldg.rect.y + 12} x2={mx + 17} y2={bldg.rect.y + 27} stroke="rgba(251,191,36,0.45)" strokeWidth="0.8" />
                                <line x1={mx + 34} y1={bldg.rect.y + 12} x2={mx + 34} y2={bldg.rect.y + 27} stroke="rgba(251,191,36,0.45)" strokeWidth="0.8" />
                                <line x1={mx + 51} y1={bldg.rect.y + 12} x2={mx + 51} y2={bldg.rect.y + 27} stroke="rgba(251,191,36,0.45)" strokeWidth="0.8" />
                              </g>
                            )
                          })}
                          {/* Minimalist East Wing Equipment Parapet Zone */}
                          <rect
                            x={bldg.rect.x + bldg.rect.width - 48}
                            y={bldg.rect.y + 12}
                            width={32}
                            height={20}
                            rx="2"
                            fill="none"
                            stroke="rgba(251,191,36,0.5)"
                            strokeWidth="1"
                            strokeDasharray="3 2"
                          />
                        </g>
                      )}

                      {/* 3. RTL: Modern Tech Quad with Landscaped Courtyard & Reflecting Pool */}
                      {bldg.id === 'RTL' && bldg.innerRect && (
                        <g pointerEvents="none">
                          {/* Dark courtyard base */}
                          <rect
                            x={bldg.innerRect.x}
                            y={bldg.innerRect.y}
                            width={bldg.innerRect.width}
                            height={bldg.innerRect.height}
                            rx="16"
                            fill="rgba(15,23,42,0.6)"
                            stroke="rgba(56,189,248,0.3)"
                            strokeWidth="1.2"
                          />
                          {/* Glowing Reflecting Pool */}
                          <rect
                            x={bldg.innerRect.x + 30}
                            y={bldg.innerRect.y + 35}
                            width={70}
                            height={60}
                            rx="8"
                            fill="rgba(14,165,233,0.18)"
                            stroke="rgba(56,189,248,0.6)"
                            strokeWidth="1.2"
                          />
                          {/* Subtle Pool Water Sheen Line */}
                          <line
                            x1={bldg.innerRect.x + 42}
                            y1={bldg.innerRect.y + 65}
                            x2={bldg.innerRect.x + 88}
                            y2={bldg.innerRect.y + 65}
                            stroke="rgba(56,189,248,0.5)"
                            strokeWidth="1"
                          />
                          {/* Paved Walkway Connections */}
                          <line x1={bldg.innerRect.x} y1={bldg.innerRect.y + 65} x2={bldg.innerRect.x + 30} y2={bldg.innerRect.y + 65} stroke="rgba(148,163,184,0.4)" strokeWidth="2.5" />
                          <line x1={bldg.innerRect.x + 100} y1={bldg.innerRect.y + 65} x2={bldg.innerRect.x + 130} y2={bldg.innerRect.y + 65} stroke="rgba(148,163,184,0.4)" strokeWidth="2.5" />
                          <line x1={bldg.innerRect.x + 65} y1={bldg.innerRect.y} x2={bldg.innerRect.x + 65} y2={bldg.innerRect.y + 35} stroke="rgba(148,163,184,0.4)" strokeWidth="2.5" />
                          <line x1={bldg.innerRect.x + 65} y1={bldg.innerRect.y + 95} x2={bldg.innerRect.x + 65} y2={bldg.innerRect.y + 130} stroke="rgba(148,163,184,0.4)" strokeWidth="2.5" />

                          {/* Inner Glass Curtain-Wall Perimeter Frame */}
                          <rect
                            x={bldg.innerRect.x}
                            y={bldg.innerRect.y}
                            width={bldg.innerRect.width}
                            height={bldg.innerRect.height}
                            rx="16"
                            fill="none"
                            stroke="rgba(56,189,248,0.5)"
                            strokeWidth="1.6"
                          />

                          {/* RTL Center Courtyard Title */}
                          <text
                            x={bldg.innerRect.x + bldg.innerRect.width / 2}
                            y={bldg.innerRect.y + 22}
                            fill="rgba(56,189,248,0.7)"
                            fontSize="8"
                            fontWeight="800"
                            textAnchor="middle"
                            fontFamily="var(--font-mono)"
                            letterSpacing="1.2px"
                          >
                            RTL COURTYARD
                          </text>
                        </g>
                      )}

                      {/* 4. NGE: Modernist Architecture Studio Bays & Structural Canopy */}
                      {bldg.id === 'NGE' && (
                        <g pointerEvents="none">
                          {/* 3 Modular Studio Drafting Bays */}
                          {[0, 1, 2].map((i) => (
                            <rect
                              key={i}
                              x={bldg.rect.x + 16 + i * 36}
                              y={bldg.rect.y + 18}
                              width={26}
                              height={38}
                              rx="2"
                              fill="rgba(234,88,12,0.18)"
                              stroke="rgba(251,146,60,0.55)"
                              strokeWidth="1"
                            />
                          ))}
                          {/* Cantilever Gallery Awning Line */}
                          <line
                            x1={bldg.rect.x + 130}
                            y1={bldg.rect.y + 16}
                            x2={bldg.rect.x + 130}
                            y2={bldg.rect.y + 80}
                            stroke="rgba(251,146,60,0.65)"
                            strokeWidth="2"
                            strokeDasharray="4 2"
                          />
                        </g>
                      )}

                      {/* 5. LRAC: Central Library Elliptical Glass Skylight Dome (Single-Floor) */}
                      {bldg.id === 'LRAC' && (
                        <g pointerEvents="none">
                          {/* Elliptical Glass Dome */}
                          <ellipse
                            cx={bldg.rect.x + bldg.rect.width / 2}
                            cy={bldg.rect.y + 120}
                            rx="22"
                            ry="32"
                            fill="rgba(201,164,74,0.15)"
                            stroke="rgba(201,164,74,0.65)"
                            strokeWidth="1.6"
                          />
                          {/* Spider Glazing Ribs */}
                          <line x1={bldg.rect.x + bldg.rect.width / 2 - 22} y1={bldg.rect.y + 120} x2={bldg.rect.x + bldg.rect.width / 2 + 22} y2={bldg.rect.y + 120} stroke="rgba(201,164,74,0.5)" strokeWidth="0.9" />
                          <line x1={bldg.rect.x + bldg.rect.width / 2} y1={bldg.rect.y + 120 - 32} x2={bldg.rect.x + bldg.rect.width / 2} y2={bldg.rect.y + 120 + 32} stroke="rgba(201,164,74,0.5)" strokeWidth="0.9" />
                          {/* Inner Dome Ring */}
                          <ellipse
                            cx={bldg.rect.x + bldg.rect.width / 2}
                            cy={bldg.rect.y + 120}
                            rx="12"
                            ry="18"
                            fill="none"
                            stroke="rgba(201,164,74,0.4)"
                            strokeWidth="1"
                            strokeDasharray="3 2"
                          />
                          {/* Modern Terrace Railing Lines */}
                          <line x1={bldg.rect.x + 14} y1={bldg.rect.y + 26} x2={bldg.rect.x + 56} y2={bldg.rect.y + 26} stroke="rgba(201,164,74,0.5)" strokeWidth="1" strokeDasharray="4 2" />
                          <line x1={bldg.rect.x + 14} y1={bldg.rect.y + 214} x2={bldg.rect.x + 56} y2={bldg.rect.y + 214} stroke="rgba(201,164,74,0.5)" strokeWidth="1" strokeDasharray="4 2" />
                        </g>
                      )}

                      {/* 6. GLE: 8-Story Flagship High-Rise Penthouse & Modern Louvers */}
                      {bldg.id === 'GLE' && (
                        <g pointerEvents="none">
                          {/* Observation Deck Perimeter Railing */}
                          <rect
                            x={bldg.rect.x + 18}
                            y={bldg.rect.y + 8}
                            width={bldg.rect.width - 36}
                            height={bldg.rect.height - 16}
                            rx="4"
                            fill="none"
                            stroke="rgba(201,164,74,0.45)"
                            strokeWidth="1"
                            strokeDasharray="6 3"
                          />
                          {/* Rooftop Central Mechanical Penthouse */}
                          <rect
                            x={bldg.rect.x + bldg.rect.width / 2 - 40}
                            y={bldg.rect.y + 14}
                            width={80}
                            height={30}
                            rx="3"
                            fill="rgba(76,29,34,0.8)"
                            stroke="rgba(201,164,74,0.7)"
                            strokeWidth="1.2"
                          />
                          {/* Sleek Horizontal Louver Array on Penthouse Roof */}
                          <line x1={bldg.rect.x + bldg.rect.width / 2 - 32} y1={bldg.rect.y + 22} x2={bldg.rect.x + bldg.rect.width / 2 + 32} y2={bldg.rect.y + 22} stroke="rgba(201,164,74,0.7)" strokeWidth="0.8" />
                          <line x1={bldg.rect.x + bldg.rect.width / 2 - 32} y1={bldg.rect.y + 29} x2={bldg.rect.x + bldg.rect.width / 2 + 32} y2={bldg.rect.y + 29} stroke="rgba(201,164,74,0.7)" strokeWidth="0.8" />
                          <line x1={bldg.rect.x + bldg.rect.width / 2 - 32} y1={bldg.rect.y + 36} x2={bldg.rect.x + bldg.rect.width / 2 + 32} y2={bldg.rect.y + 36} stroke="rgba(201,164,74,0.7)" strokeWidth="0.8" />
                          {/* Vertical High-Rise Glass Facade Mullion Accents */}
                          <line x1={bldg.rect.x + 80} y1={bldg.rect.y} x2={bldg.rect.x + 80} y2={bldg.rect.y + bldg.rect.height} stroke="rgba(124,29,38,0.6)" strokeWidth="0.8" />
                          <line x1={bldg.rect.x + 280} y1={bldg.rect.y} x2={bldg.rect.x + 280} y2={bldg.rect.y + bldg.rect.height} stroke="rgba(124,29,38,0.6)" strokeWidth="0.8" />
                        </g>
                      )}

                      {/* 7. ACAD: Modern Collegiate Academic Wing Bays */}
                      {bldg.id === 'ACAD' && (
                        <g pointerEvents="none">
                          {/* 4 Modular Classroom Bays */}
                          {[0, 1, 2, 3].map((i) => (
                            <rect
                              key={i}
                              x={bldg.rect.x + 18}
                              y={bldg.rect.y + 45 + i * 44}
                              width={75}
                              height={28}
                              rx="2"
                              fill="rgba(51,65,85,0.4)"
                              stroke="rgba(100,116,139,0.5)"
                              strokeWidth="0.9"
                            />
                          ))}
                          {/* East Facade Sun-Shading Fins */}
                          {Array.from({ length: 6 }).map((_, li) => (
                            <line
                              key={li}
                              x1={bldg.rect.x + bldg.rect.width - 12}
                              y1={bldg.rect.y + 50 + li * 24}
                              x2={bldg.rect.x + bldg.rect.width - 2}
                              y2={bldg.rect.y + 50 + li * 24}
                              stroke="rgba(148,163,184,0.6)"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          ))}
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
                          fill="rgba(10, 15, 30, 0.97)"
                          stroke={bldg.theme.primary}
                          strokeWidth="1.5"
                        />
                        {/* Gold Left Theme Stripe */}
                        <rect
                          x={px}
                          y={py}
                          width="3.5"
                          height={ph}
                          rx="1.5"
                          fill="#c9a44a"
                        />
                        {/* Gold right corner dot accent */}
                        <circle
                          cx={px + pw - 5}
                          cy={py + ph / 2}
                          r="2"
                          fill="rgba(201,164,74,0.5)"
                        />

                        {/* Building Name: NGE, RTL, GLE, ALLIED, ME, ACAD, LRAC */}
                        <text
                          x={px + 9}
                          y={py + ph / 2 + 3.8}
                          fill="#ffffff"
                          fontSize="10"
                          fontWeight="900"
                          fontFamily="var(--font-mono)"
                          letterSpacing="1px"
                        >
                          {bldg.shortName}
                        </text>

                        {/* Floor Count Tag */}
                        <text
                          x={px + pw - 10}
                          y={py + ph / 2 + 3.5}
                          fill="rgba(201,164,74,0.8)"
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
                        rx="5"
                        className="pin-red-box"
                        filter="url(#box-glow)"
                      />

                      {/* Clean luminous center pin beacon dot */}
                      <circle
                        cx={pin.x + pin.w / 2}
                        cy={pin.y + pin.h / 2}
                        r="4"
                        fill="rgba(255,255,255,0.9)"
                        className="pin-center-dot"
                      />
                      <circle
                        cx={pin.x + pin.w / 2}
                        cy={pin.y + pin.h / 2}
                        r="2"
                        fill="#ff1744"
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
                {/* ===== COMPASS ROSE (top-right corner) ===== */}
                <g transform="translate(955, 52)" pointerEvents="none">
                  {/* Outer ring */}
                  <circle cx="0" cy="0" r="28" fill="rgba(15,23,42,0.8)" stroke="rgba(201,164,74,0.3)" strokeWidth="1" />
                  <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(148,163,184,0.15)" strokeWidth="0.5" />
                  {/* N arrow */}
                  <polygon points="0,-20 4,-6 0,-10 -4,-6" fill="rgba(201,164,74,0.9)" />
                  {/* S arrow */}
                  <polygon points="0,20 4,6 0,10 -4,6" fill="rgba(148,163,184,0.4)" />
                  {/* E arrow */}
                  <polygon points="20,0 6,4 10,0 6,-4" fill="rgba(148,163,184,0.4)" />
                  {/* W arrow */}
                  <polygon points="-20,0 -6,4 -10,0 -6,-4" fill="rgba(148,163,184,0.4)" />
                  {/* Cardinal labels */}
                  <text x="0" y="-25" textAnchor="middle" fill="rgba(201,164,74,0.9)" fontSize="7" fontWeight="900" fontFamily="var(--font-mono)">N</text>
                  <text x="0" y="31" textAnchor="middle" fill="rgba(148,163,184,0.55)" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">S</text>
                  <text x="27" y="2" textAnchor="middle" fill="rgba(148,163,184,0.55)" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">E</text>
                  <text x="-27" y="2" textAnchor="middle" fill="rgba(148,163,184,0.55)" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">W</text>
                  {/* Center dot */}
                  <circle cx="0" cy="0" r="3" fill="rgba(201,164,74,0.8)" />
                  <circle cx="0" cy="0" r="1.5" fill="rgba(255,255,255,0.9)" />
                </g>

                {/* ===== SCALE BAR (bottom-left) ===== */}
                <g transform="translate(24, 556)" pointerEvents="none">
                  <rect x="0" y="0" width="80" height="6" rx="1" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.2)" strokeWidth="0.5" />
                  <rect x="0" y="0" width="40" height="6" rx="1" fill="rgba(201,164,74,0.5)" />
                  <rect x="40" y="0" width="40" height="6" fill="rgba(148,163,184,0.25)" />
                  <text x="0" y="-3" fill="rgba(148,163,184,0.5)" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">0</text>
                  <text x="80" y="-3" textAnchor="end" fill="rgba(148,163,184,0.5)" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">50m</text>
                  <text x="40" y="14" textAnchor="middle" fill="rgba(148,163,184,0.4)" fontSize="5" fontFamily="var(--font-mono)">SCALE REFERENCE</text>
                </g>

                {/* ===== MAP COORDINATES TAG (bottom-right) ===== */}
                <g transform="translate(700, 556)" pointerEvents="none">
                  <rect x="0" y="-8" width="196" height="16" rx="3" fill="rgba(15,23,42,0.6)" stroke="rgba(148,163,184,0.1)" strokeWidth="0.5" />
                  <text x="8" y="3" fill="rgba(148,163,184,0.45)" fontSize="6.5" fontFamily="var(--font-mono)" fontWeight="600">10.3157° N, 123.8854° E  ·  MANDAUE CAMPUS</text>
                </g>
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
