import { useState, useMemo, useEffect, useRef } from 'react'
import {
  campusMapData,
} from './data'
import logo from './image/cit logo.png'
import imgActualBins from './image/realtrash.jpg'
import imgThisWeekTrash from './image/thisweektrash.jpg'
import campusReferenceImage from './image/wewe.png'

const buildingBinCounts = {
  ALLIED: 3,
  SAL: 3,
  ME: 2,
  ELEM: 3,
  RTL: 5,
  NGE: 2,
  GLE: 2,
  ACAD: 3,
}

const getPinPhoto = (period) => period === 'thisWeek' ? imgThisWeekTrash : imgActualBins

const buildingPhotoGroups = Object.entries(
  import.meta.glob('./image/*/*.{jpg,jpeg,png,webp}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
).reduce((groups, [path, url]) => {
  const buildingId = path.split('/')[2].toUpperCase()
  if (!groups[buildingId]) groups[buildingId] = []
  groups[buildingId].push({ path, url })
  return groups
}, {})

Object.values(buildingPhotoGroups).forEach((photos) => {
  photos.sort((left, right) => {
    const getNumber = (path) => Number(path.match(/\((\d+)\)(?=\.[^.]+$)/)?.[1] || 0)
    return getNumber(left.path) - getNumber(right.path)
  })
})

const getBuildingBinPhoto = (buildingId, floor, binIdx) => {
  const photos = buildingPhotoGroups[buildingId] || []
  const binsPerFloor = buildingBinCounts[buildingId] || 1
  const photoIndex = (floor - 1) * binsPerFloor + binIdx - 1
  return photos[photoIndex]?.url || imgActualBins
}

const binPhotoDatabaseName = 'citu-waste-bin-photos'
const binPhotoStoreName = 'bin-photos'

const openBinPhotoDatabase = () => new Promise((resolve, reject) => {
  if (!window.indexedDB) {
    reject(new Error('Browser storage is unavailable.'))
    return
  }

  const request = window.indexedDB.open(binPhotoDatabaseName, 1)
  request.onupgradeneeded = () => {
    const database = request.result
    if (!database.objectStoreNames.contains(binPhotoStoreName)) {
      database.createObjectStore(binPhotoStoreName)
    }
  }
  request.onsuccess = () => resolve(request.result)
  request.onerror = () => reject(request.error || new Error('Could not open browser storage.'))
})

const loadBinPhoto = async (binId) => {
  const database = await openBinPhotoDatabase()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(binPhotoStoreName, 'readonly')
    const request = transaction.objectStore(binPhotoStoreName).get(binId)
    request.onsuccess = () => resolve(request.result || null)
    transaction.oncomplete = () => database.close()
    transaction.onerror = () => {
      database.close()
      reject(transaction.error || new Error('Could not load the saved bin photo.'))
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error || new Error('Loading the saved bin photo was cancelled.'))
    }
  })
}

const saveBinPhoto = async (binId, file) => {
  const database = await openBinPhotoDatabase()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(binPhotoStoreName, 'readwrite')
    transaction.objectStore(binPhotoStoreName).put(file, binId)
    transaction.oncomplete = () => {
      database.close()
      resolve()
    }
    transaction.onerror = () => {
      database.close()
      reject(transaction.error || new Error('Could not save the bin photo.'))
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error || new Error('Saving the bin photo was cancelled.'))
    }
  })
}

const binImageMap = {
  actual: imgActualBins,
}

const getReferencePinPosition = (pin) => {
  const leftByBuilding = {
    ALLIED: ['20%', '27%', '34%', '41%', '48%'],
    SAL: [],
    ME: [],
    ELEM: [],
    RTL: ['42%', '55%', '48%', '35%'],
    NGE: ['17%', '24%'],
    GLE: ['57%', '69%'],
    ACAD: ['76%', '82%'],
  }

  const topByBuilding = {
    ALLIED: ['62%', '62%', '62%', '62%', '62%'],
    SAL: [],
    ME: [],
    ELEM: [],
    RTL: ['18%', '30%', '42%', '30%'],
    NGE: ['66%', '58%'],
    GLE: ['50%', '57%'],
    ACAD: ['62%', '70%'],
  }
  const pinIndex = pin.pinIdx - 1
  return {
    left: leftByBuilding[pin.buildingId]?.[pinIndex] || '50%',
    top: topByBuilding[pin.buildingId]?.[pinIndex] || '50%',
  }
}

const getBinPin = (buildingId, floor, pinIdx) => {
  const existingPin = campusMapData.pins.find(
    (pin) => pin.buildingId === buildingId && pin.floor === floor && pin.pinIdx === pinIdx,
  )
  if (existingPin) return existingPin

  const building = campusMapData.buildings.find((item) => item.id === buildingId)
  const buildingName = building?.name || buildingId
  return {
    id: `PIN-${buildingId}-F${floor}-${pinIdx}`,
    buildingId,
    buildingName,
    floor,
    totalFloors: building?.floors || 1,
    pinIdx,
    name: `${buildingName} Pin ${pinIdx}`,
    location: `${buildingName} · Floor ${floor}`,
    wing: 'Waste collection point',
  }
}

const BrightWasteBinIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 32"
    fill="none"
    aria-hidden="true"
  >
    <ellipse cx="14" cy="29" rx="11" ry="2" fill="#1f2937" opacity="0.14" />
    <rect x="5" y="8" width="18" height="20" rx="3" fill="#ffffff" stroke="#263445" strokeWidth="1.2" />
    <path d="M5 13h18" stroke="#263445" strokeWidth="1.2" />
    <rect x="7" y="14.5" width="3.5" height="11" rx="1" fill="#22c55e" />
    <rect x="10.5" y="14.5" width="3.5" height="11" rx="1" fill="#38bdf8" />
    <rect x="14" y="14.5" width="3.5" height="11" rx="1" fill="#ef4444" />
    <rect x="17.5" y="14.5" width="3.5" height="11" rx="1" fill="#facc15" />
    <rect x="4" y="5" width="20" height="4.5" rx="2" fill="#263445" />
    <rect x="9" y="2.5" width="10" height="3.5" rx="1.7" fill="#c69f49" stroke="#263445" strokeWidth="0.8" />
    <circle cx="14" cy="11" r="1.2" fill="#263445" />
  </svg>
)

// Crisp SVG Icons (Enterprise UI)
const Icons = {
  Camera: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
      <circle cx="12" cy="13" r="4"></circle>
    </svg>
  ),
  Crosshair: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="22" y1="12" x2="18" y2="12"></line>
      <line x1="6" y1="12" x2="2" y2="12"></line>
      <line x1="12" y1="6" x2="12" y2="2"></line>
      <line x1="12" y1="22" x2="12" y2="18"></line>
    </svg>
  ),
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
  // Campus Interactive Map State (Focused on 3D Isometric View)
  const mapViewMode = '3D'
  const [activeFloorLevel, setActiveFloorLevel] = useState(1) // 1..8
  const [selectedMapBuilding, setSelectedMapBuilding] = useState('ALL')
  const [selectedMapFloor, setSelectedMapFloor] = useState('ALL')
  const [mapSearch, setMapSearch] = useState('')
  const [selectedMapBin, setSelectedMapBin] = useState(null)
  const [selectedWastePeriod, setSelectedWastePeriod] = useState('thisWeek')
  const [storedBinPhoto, setStoredBinPhoto] = useState(null)
  const [binPhotoObjectUrl, setBinPhotoObjectUrl] = useState(null)
  const [binPhotoError, setBinPhotoError] = useState('')
  const [isSavingBinPhoto, setIsSavingBinPhoto] = useState(false)
  const photoUploadInputRef = useRef(null)
  const binPhotoLoadVersionRef = useRef(0)
  const [hoveredPin, setHoveredPin] = useState(null)
  const [hoveredBuilding, setHoveredBuilding] = useState(null)
  const [isPhotoZoomed, setIsPhotoZoomed] = useState(false)
  const [isNgeFloorModalOpen, setIsNgeFloorModalOpen] = useState(false)
  const [ngeSelectedFloor, setNgeSelectedFloor] = useState(1)
  const [isRtlFloorModalOpen, setIsRtlFloorModalOpen] = useState(false)
  const [rtlSelectedFloor, setRtlSelectedFloor] = useState(1)
  const [isAlliedFloorModalOpen, setIsAlliedFloorModalOpen] = useState(false)
  const [alliedSelectedFloor, setAlliedSelectedFloor] = useState(1)
  const [buildingFloorModal, setBuildingFloorModal] = useState(null)
  const [selectedBuildingFloor, setSelectedBuildingFloor] = useState('ALL')
  const [buildingBinGallery, setBuildingBinGallery] = useState(null)
  const selectedBinPhotoKey = selectedMapBin
    ? `${selectedMapBin.id}:${selectedWastePeriod}`
    : null
  const activeStoredBinPhoto = storedBinPhoto?.key === selectedBinPhotoKey
    ? storedBinPhoto.blob
    : null
  const selectedBinPhotoUrl = storedBinPhoto?.key === selectedBinPhotoKey && binPhotoObjectUrl
    ? binPhotoObjectUrl.url
    : selectedMapBin?.source === 'building-gallery'
      ? getBuildingBinPhoto(selectedMapBin.buildingId, selectedMapBin.floor, selectedMapBin.pinIdx)
      : getPinPhoto(selectedWastePeriod)

  useEffect(() => {
    let cancelled = false
    const loadVersion = ++binPhotoLoadVersionRef.current
    setStoredBinPhoto(null)
    setBinPhotoError('')

    if (!selectedBinPhotoKey) return () => { cancelled = true }

    loadBinPhoto(selectedBinPhotoKey)
      .then((blob) => {
        if (!cancelled && loadVersion === binPhotoLoadVersionRef.current && blob) {
          setStoredBinPhoto({ key: selectedBinPhotoKey, blob })
        }
      })
      .catch((error) => {
        if (!cancelled && loadVersion === binPhotoLoadVersionRef.current) {
          console.error('Unable to load the saved bin photo:', error)
          setBinPhotoError('Could not load this bin’s saved photo.')
        }
      })

    return () => { cancelled = true }
  }, [selectedBinPhotoKey])

  useEffect(() => {
    if (!activeStoredBinPhoto) {
      setBinPhotoObjectUrl(null)
      return
    }

    const url = URL.createObjectURL(activeStoredBinPhoto)
    setBinPhotoObjectUrl({ key: selectedBinPhotoKey, url })
    return () => URL.revokeObjectURL(url)
  }, [activeStoredBinPhoto, selectedBinPhotoKey])

  const handleBinPhotoUpload = async (event) => {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setBinPhotoError('Choose an image file to update this bin photo.')
      return
    }

    if (!selectedBinPhotoKey) {
      setBinPhotoError('Select a bin before uploading a photo.')
      return
    }

    ++binPhotoLoadVersionRef.current
    setIsSavingBinPhoto(true)
    setBinPhotoError('')
    try {
      await saveBinPhoto(selectedBinPhotoKey, file)
      setStoredBinPhoto({ key: selectedBinPhotoKey, blob: file })
    } catch (error) {
      console.error('Unable to save the uploaded bin photo:', error)
      setBinPhotoError('Could not save this photo in browser storage. Try another image.')
    } finally {
      setIsSavingBinPhoto(false)
    }
  }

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

  // Pin currently displayed in the corner photo inspector dock
  const displayPinForDock = useMemo(() => {
    return hoveredPin || selectedMapBin || canvasMapPins[0] || null
  }, [hoveredPin, selectedMapBin, canvasMapPins])
  const selectedBinUpdatedAt = useMemo(
    () => new Date(),
    [selectedMapBin?.id],
  )
  const selectedWasteTrend = useMemo(() => {
    const isRtlFloorOneBinOne = selectedMapBin?.buildingId === 'RTL'
      && selectedMapBin?.floor === 1
      && selectedMapBin?.pinIdx === 1
    const lastWeek = isRtlFloorOneBinOne
      ? 90
      : Math.floor(Math.random() * 9) + 2
    const thisWeek = Math.floor(Math.random() * Math.min(5, lastWeek - 1)) + 1
    return {
      lastWeek,
      thisWeek,
      reduction: lastWeek - thisWeek,
    }
  }, [selectedMapBin?.id])

  const handleSelectBuildingFromMap = (buildingId) => {
    setSelectedMapBuilding(buildingId)
    setSelectedMapFloor('ALL')
    setActiveFloorLevel(1)
    setSelectedBuildingFloor('ALL')
    setBuildingBinGallery(null)
    setBuildingFloorModal(buildingId)
  }

  const handleNextMapBin = () => {
    if (!selectedMapBin) return
    if (selectedMapBin.source === 'building-gallery') {
      const binCount = buildingBinCounts[selectedMapBin.buildingId] || 1
      const nextPinIdx = selectedMapBin.pinIdx >= binCount ? 1 : selectedMapBin.pinIdx + 1
      setSelectedMapBin({
        ...getBinPin(selectedMapBin.buildingId, selectedMapBin.floor, nextPinIdx),
        source: 'building-gallery',
      })
      return
    }
    const idx = filteredMapPins.findIndex((p) => p.id === selectedMapBin.id)
    if (idx >= 0 && idx < filteredMapPins.length - 1) {
      setSelectedMapBin(filteredMapPins[idx + 1])
    } else if (filteredMapPins.length > 0) {
      setSelectedMapBin(filteredMapPins[0])
    }
  }

  const handlePrevMapBin = () => {
    if (!selectedMapBin) return
    if (selectedMapBin.source === 'building-gallery') {
      const binCount = buildingBinCounts[selectedMapBin.buildingId] || 1
      const prevPinIdx = selectedMapBin.pinIdx <= 1 ? binCount : selectedMapBin.pinIdx - 1
      setSelectedMapBin({
        ...getBinPin(selectedMapBin.buildingId, selectedMapBin.floor, prevPinIdx),
        source: 'building-gallery',
      })
      return
    }
    const idx = filteredMapPins.findIndex((p) => p.id === selectedMapBin.id)
    if (idx > 0) {
      setSelectedMapBin(filteredMapPins[idx - 1])
    } else if (filteredMapPins.length > 0) {
      setSelectedMapBin(filteredMapPins[filteredMapPins.length - 1])
    }
  }

  // Keyboard navigation for modal (Esc to close, Left/Right for bin browsing)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isPhotoZoomed) {
          setIsPhotoZoomed(false)
        } else if (buildingFloorModal) {
          setBuildingFloorModal(null)
        } else if (selectedMapBin) {
          setSelectedMapBin(null)
        }
      } else if (selectedMapBin && !isPhotoZoomed) {
        if (e.key === 'ArrowLeft') {
          handlePrevMapBin()
        } else if (e.key === 'ArrowRight') {
          handleNextMapBin()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedMapBin, isPhotoZoomed, buildingFloorModal, filteredMapPins])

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
            <span className="sys-engine-tag">CAMPUS BUILDING DIRECTORY</span>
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
          {/* STREAMLINED MAP COMMAND DECK */}
          <div className="map-toolbar-panel modern-deck">
            {/* ROW 1: BUILDING SCOPE & SEARCH */}
            <div className="deck-row deck-row-primary">
              <div className="deck-group building-group">
                <span className="deck-label mono-text">BUILDINGS</span>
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
                  {campusMapData.buildings
                    .filter((b) => !['ELEM', 'ACAD'].includes(b.id))
                    .map((b) => (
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

              <div className="search-input-box map-search">
                <Icons.Search />
                <input
                  type="text"
                  placeholder="Search pin location or building (NGE, RTL, GLE, etc.)..."
                  value={mapSearch}
                  onChange={(e) => setMapSearch(e.target.value)}
                />
              </div>
            </div>

            {/* ROW 2: UNIFIED FLOOR CONTROLS & TELEMETRY */}
            <div className="deck-row deck-row-secondary">
              <div className="deck-group floor-group">
                <span className="deck-label mono-text">FLOOR LEVEL</span>

                <div className="unified-floor-bar">
                  <button
                    className="floor-step-btn prev"
                    onClick={() => {
                      const maxFl = activeBuilding?.floors || 8
                      const next = activeFloorLevel > 1 ? activeFloorLevel - 1 : maxFl
                      handleFloorChange(next)
                    }}
                    title="Previous Floor"
                  >
                    <Icons.ChevronLeft />
                  </button>

                  <div className="floor-pills-wrap">
                    <button
                      className={`floor-pill ${selectedMapFloor === 'ALL' ? 'active' : ''}`}
                      onClick={() => handleFloorChange('ALL')}
                    >
                      All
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

                  <button
                    className="floor-step-btn next"
                    onClick={() => {
                      const maxFl = activeBuilding?.floors || 8
                      const next = activeFloorLevel < maxFl ? activeFloorLevel + 1 : 1
                      handleFloorChange(next)
                    }}
                    title="Next Floor"
                  >
                    <Icons.ChevronRight />
                  </button>

                  <div className="floor-level-pill-tag mono-text">
                    LEVEL {activeFloorLevel} / {activeBuilding?.floors || 8}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* MAP CANVAS & INTERACTIVE 3D ISOMETRIC ARCHITECTURAL MODEL */}
          <div className="map-canvas-card 3d-mode">
            <div className="campus-map-interactive-viewport">
              <div className="campus-reference-stage">
                <img
                  src={campusReferenceImage}
                  alt="CIT University 3D campus model"
                  className="campus-reference-image"
                  draggable="false"
                />

                {campusMapData.buildings
                  .filter((building) => !['ELEM', 'ACAD'].includes(building.id)
                    && (selectedMapBuilding === 'ALL' || building.id === selectedMapBuilding))
                  .map((building) => (
                    <button
                      key={`reference-building-${building.id}`}
                      type="button"
                      className={`reference-building-label ${selectedMapBuilding === building.id ? 'active' : ''}`}
                      style={{
                        left: ({
                          ALLIED: '16%',
                          ME: '49%',
                          SAL: '49%',
                          ELEM: '69%',
                          RTL: '41%',
                          NGE: '24%',
                          GLE: '67%',
                          ACAD: '84%',
                        })[building.id],
                        top: ({
                          ALLIED: '36%',
                          ME: '11%',
                          SAL: '23%',
                          ELEM: '18%',
                          RTL: '39%',
                          NGE: '68%',
                          GLE: '39%',
                          ACAD: '55%',
                        })[building.id],
                      }}
                      onClick={() => handleSelectBuildingFromMap(building.id)}
                      title={`View ${building.name}`}
                    >
                      <span>{building.shortName}</span>
                      <small>{building.floors}F</small>
                    </button>
                  ))}


              </div>

              <svg
                viewBox="0 0 1000 600"
                className={`campus-blueprint-svg ${mapViewMode === '3D' ? 'svg-3d-view' : 'svg-2d-view'}`}
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  {/* Subtle grid patterns */}
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.06)" strokeWidth="0.7" />
                  </pattern>
                  <pattern id="grid-3d" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="0.6" />
                    <circle cx="20" cy="20" r="0.8" fill="rgba(148,163,184,0.12)" />
                  </pattern>

                  {/* Filters */}
                  <filter id="box-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#f43f5e" floodOpacity="0.7" />
                  </filter>
                  <filter id="box-glow-crit" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#ff1744" floodOpacity="1" />
                  </filter>
                  <filter id="plaque-shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000000" floodOpacity="0.5" />
                  </filter>
                  <filter id="bldg-glow-gold" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#c9a44a" floodOpacity="0.5" />
                  </filter>

                  {/* ---- CARTOON BUILDING ROOF GRADIENTS (bright & friendly) ---- */}

                  {/* ALLIED — Sky Blue Teal */}
                  <linearGradient id="grad-allied-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="55%" stopColor="#0284c7" />
                    <stop offset="100%" stopColor="#075985" />
                  </linearGradient>
                  <linearGradient id="grad-allied-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>

                  {/* ME — Warm Amber / Golden */}
                  <linearGradient id="grad-me-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="55%" stopColor="#d97706" />
                    <stop offset="100%" stopColor="#b45309" />
                  </linearGradient>
                  <linearGradient id="grad-me-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>

                  {/* RTL — Deep Indigo / Violet */}
                  <linearGradient id="grad-rtl-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="55%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#3730a3" />
                  </linearGradient>
                  <linearGradient id="grad-rtl-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                  <linearGradient id="grad-rtl-atrium" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.55" />
                  </linearGradient>

                  {/* NGE — Terracotta / Brick Orange */}
                  <linearGradient id="grad-nge-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="55%" stopColor="#ea580c" />
                    <stop offset="100%" stopColor="#c2410c" />
                  </linearGradient>
                  <linearGradient id="grad-nge-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fb923c" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>

                  {/* LRAC — Honey Gold / Warm Yellow */}
                  <linearGradient id="grad-lrac-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#eab308" />
                    <stop offset="55%" stopColor="#ca8a04" />
                    <stop offset="100%" stopColor="#a16207" />
                  </linearGradient>
                  <linearGradient id="grad-lrac-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#facc15" />
                    <stop offset="100%" stopColor="#eab308" />
                  </linearGradient>

                  {/* GLE — CIT-U Crimson Maroon */}
                  <linearGradient id="grad-gle-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e11d48" />
                    <stop offset="55%" stopColor="#be123c" />
                    <stop offset="100%" stopColor="#881337" />
                  </linearGradient>
                  <linearGradient id="grad-gle-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#e11d48" />
                  </linearGradient>

                  {/* ACAD — Slate Blue / Academic */}
                  <linearGradient id="grad-acad-roof" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="55%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                  <linearGradient id="grad-acad-wall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>

                  {/* Cartoon sky background gradient */}
                  <linearGradient id="cartoon-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f8fbff" />
                    <stop offset="100%" stopColor="#eaf3f8" />
                  </linearGradient>

                  {/* Cartoon ground gradient */}
                  <linearGradient id="cartoon-ground" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#d9eee2" stopOpacity="0.70" />
                    <stop offset="100%" stopColor="#edf7f1" stopOpacity="0.55" />
                  </linearGradient>

                  {/* Glass sheen overlay for 3D buildings */}
                  <linearGradient id="glass-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
                    <stop offset="40%" stopColor="#ffffff" stopOpacity="0.06" />
                    <stop offset="65%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
                  </linearGradient>
                </defs>

                {/* ===== CARTOON SKY BASE ===== */}
                <rect width="1000" height="600" fill="url(#cartoon-sky)" />

                {/* ===== AMBIENT BOKEH GLOW LAYER (softer cartoon glow) ===== */}
                <g pointerEvents="none" opacity="0.55">
                  <circle cx="80"  cy="80"  r="80" fill="rgba(56,189,248,0.10)" />
                  <circle cx="920" cy="70"  r="90" fill="rgba(244,190,190,0.12)" />
                  <circle cx="920" cy="530" r="80" fill="rgba(201,164,74,0.10)" />
                  <circle cx="80"  cy="530" r="70" fill="rgba(146,39,53,0.07)" />
                  <circle cx="500" cy="300" r="130" fill="rgba(129,140,248,0.06)" />
                </g>

                {/* ===== CAMPUS TITLE WATERMARK ===== */}
                <g pointerEvents="none">
                  <text
                    x="500" y="582"
                    textAnchor="middle"
                    fill="rgba(101,117,138,0.18)"
                    fontSize="16"
                    fontWeight="900"
                    fontFamily="Inter, sans-serif"
                    letterSpacing="5px"
                  >
                    CEBU INSTITUTE OF TECHNOLOGY — UNIVERSITY
                  </text>
                  <text
                    x="500" y="595"
                    textAnchor="middle"
                    fill="rgba(128,96,31,0.16)"
                    fontSize="7"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    letterSpacing="3px"
                  >
                    CAMPUS WASTE &amp; GARBAGE BIN PIN LOCATOR v2.0
                  </text>
                </g>

                {/* ===== CARTOON CAMPUS GROUND PATHWAYS & LANDSCAPING ===== */}
                <g className="campus-ground-infrastructure" pointerEvents="none">
                  {/* Lush cartoon lawns */}
                  <rect x="35" y="160" width="145" height="230" rx="16" fill="#dff1e7" stroke="#aed8c2" strokeWidth="1.5" />
                  <rect x="610" y="180" width="105" height="135" rx="14" fill="#dff1e7" stroke="#aed8c2" strokeWidth="1.5" />

                  {/* Main North-South Campus Promenade */}
                  <path d="M 458,20 L 458,485" stroke="#dce4ec" strokeWidth="24" strokeLinecap="round" />
                  <path d="M 458,20 L 458,485" stroke="#c5a65f" strokeWidth="1.5" strokeDasharray="10 7" />

                  {/* East-West Concourse */}
                  <path d="M 120,412 L 820,412" stroke="#dce4ec" strokeWidth="22" strokeLinecap="round" />
                  <path d="M 120,412 L 820,412" stroke="#c5a65f" strokeWidth="1.5" strokeDasharray="10 7" />

                  {/* Inter-building walkways */}
                  <path d="M 250,110 L 250,150" stroke="#e1e7ed" strokeWidth="15" strokeLinecap="round" />
                  <path d="M 680,110 L 680,180" stroke="#e1e7ed" strokeWidth="15" strokeLinecap="round" />
                  <path d="M 458,310 L 510,310" stroke="#e1e7ed" strokeWidth="15" strokeLinecap="round" />
                  <path d="M 680,412 L 745,412" stroke="#e1e7ed" strokeWidth="15" strokeLinecap="round" />
                  <path d="M 680,520 L 745,520" stroke="#e1e7ed" strokeWidth="15" strokeLinecap="round" />

                  {/* ==== CARTOON TREES ==== */}
                  {/* West lawn trees */}
                  {[[55,200],[55,260],[55,320],[90,220],[90,290],[110,180],[120,350]].map(([tx,ty],i) => (
                    <g key={`wtree-${i}`}>
                      {/* Shadow */}
                      <ellipse cx={tx} cy={ty+18} rx="7" ry="3" fill="rgba(0,0,0,0.18)" />
                      {/* Trunk */}
                      <rect x={tx-2} y={ty+8} width="4" height="12" rx="2" fill="#92400e" />
                      {/* Foliage outer */}
                      <circle cx={tx} cy={ty} r="12" fill="#16a34a" />
                      {/* Foliage mid */}
                      <circle cx={tx-3} cy={ty-4} r="8" fill="#22c55e" />
                      {/* Foliage highlight */}
                      <circle cx={tx+2} cy={ty-7} r="5" fill="#4ade80" />
                    </g>
                  ))}
                  {/* East lawn trees */}
                  {[[625,195],[625,255],[655,215],[670,185],[680,245],[700,200]].map(([tx,ty],i) => (
                    <g key={`etree-${i}`}>
                      <ellipse cx={tx} cy={ty+18} rx="7" ry="3" fill="rgba(0,0,0,0.18)" />
                      <rect x={tx-2} y={ty+8} width="4" height="12" rx="2" fill="#92400e" />
                      <circle cx={tx} cy={ty} r="11" fill="#16a34a" />
                      <circle cx={tx-2} cy={ty-3} r="7" fill="#22c55e" />
                      <circle cx={tx+2} cy={ty-6} r="4.5" fill="#4ade80" />
                    </g>
                  ))}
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
                  else if (bldg.id === 'SAL') { px = 390; py = 42; pw = 68; ph = 24; }
                  else if (bldg.id === 'ME') { px = 390; py = 20; pw = 68; ph = 24; }
                  else if (bldg.id === 'ELEM') { px = 650; py = 42; pw = 68; ph = 24; }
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
                          {/* 3D Ground Drop Shadow - softer cartoon */}
                          <rect
                            x={bldg.rect.x + 8}
                            y={bldg.rect.y + 14}
                            width={bldg.rect.width + 10}
                            height={bldg.rect.height + 10}
                            rx={bldg.id === 'RTL' ? '32' : '12'}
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
                          rx={mapViewMode === '3D' ? '10' : '4'}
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
                            rx="18"
                            fill="#edf3fb"
                            stroke="rgba(99,102,241,0.45)"
                            strokeWidth="1.5"
                          />
                          {/* Glowing Reflecting Pool — indigo/cyan cartoon */}
                          <rect
                            x={bldg.innerRect.x + 30}
                            y={bldg.innerRect.y + 35}
                            width={70}
                            height={60}
                            rx="10"
                            fill="rgba(34,211,238,0.22)"
                            stroke="rgba(99,102,241,0.85)"
                            strokeWidth="1.8"
                          />
                          {/* Pool Water Sheen */}
                          <line
                            x1={bldg.innerRect.x + 42}
                            y1={bldg.innerRect.y + 63}
                            x2={bldg.innerRect.x + 88}
                            y2={bldg.innerRect.y + 63}
                            stroke="rgba(165,243,252,0.7)"
                            strokeWidth="1.4"
                          />
                          <line
                            x1={bldg.innerRect.x + 50}
                            y1={bldg.innerRect.y + 72}
                            x2={bldg.innerRect.x + 80}
                            y2={bldg.innerRect.y + 72}
                            stroke="rgba(165,243,252,0.4)"
                            strokeWidth="1"
                          />
                          {/* Paved Walkway Connections */}
                          <line x1={bldg.innerRect.x} y1={bldg.innerRect.y + 65} x2={bldg.innerRect.x + 30} y2={bldg.innerRect.y + 65} stroke="rgba(165,243,252,0.45)" strokeWidth="3" />
                          <line x1={bldg.innerRect.x + 100} y1={bldg.innerRect.y + 65} x2={bldg.innerRect.x + 130} y2={bldg.innerRect.y + 65} stroke="rgba(165,243,252,0.45)" strokeWidth="3" />
                          <line x1={bldg.innerRect.x + 65} y1={bldg.innerRect.y} x2={bldg.innerRect.x + 65} y2={bldg.innerRect.y + 35} stroke="rgba(165,243,252,0.45)" strokeWidth="3" />
                          <line x1={bldg.innerRect.x + 65} y1={bldg.innerRect.y + 95} x2={bldg.innerRect.x + 65} y2={bldg.innerRect.y + 130} stroke="rgba(165,243,252,0.45)" strokeWidth="3" />

                          {/* Inner Glass Curtain-Wall Perimeter Frame */}
                          <rect
                            x={bldg.innerRect.x}
                            y={bldg.innerRect.y}
                            width={bldg.innerRect.width}
                            height={bldg.innerRect.height}
                            rx="18"
                            fill="none"
                            stroke="rgba(129,140,248,0.65)"
                            strokeWidth="2"
                          />

                          {/* RTL Center Courtyard Title */}
                          <text
                            x={bldg.innerRect.x + bldg.innerRect.width / 2}
                            y={bldg.innerRect.y + 22}
                            fill="rgba(129,140,248,0.85)"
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
                              rx="3"
                              fill="rgba(249,115,22,0.28)"
                              stroke="rgba(251,146,60,0.88)"
                              strokeWidth="1.3"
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
                      {!['ELEM', 'ACAD'].includes(bldg.id) && (
                        <g className="bldg-signage-plaque" filter="url(#plaque-shadow)">
                        {/* Plaque Background Plate */}
                        <rect
                          x={px}
                          y={py}
                          width={pw}
                          height={ph}
                          rx="5"
                          fill="#ffffff"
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
                          fill="#344054"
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
                      )}
                    </g>
                  )
                })}


                {/* ===== COMPASS ROSE (top-right corner) ===== */}
                <g transform="translate(955, 52)" pointerEvents="none">
                  {/* Outer ring */}
                  <circle cx="0" cy="0" r="28" fill="#f8fbff" stroke="#d7c38e" strokeWidth="1" />
                  <circle cx="0" cy="0" r="22" fill="none" stroke="#ccd7e2" strokeWidth="0.5" />
                  {/* N arrow */}
                  <polygon points="0,-20 4,-6 0,-10 -4,-6" fill="rgba(201,164,74,0.9)" />
                  {/* S arrow */}
                  <polygon points="0,20 4,6 0,10 -4,6" fill="rgba(148,163,184,0.4)" />
                  {/* E arrow */}
                  <polygon points="20,0 6,4 10,0 6,-4" fill="rgba(148,163,184,0.4)" />
                  {/* W arrow */}
                  <polygon points="-20,0 -6,4 -10,0 -6,-4" fill="rgba(148,163,184,0.4)" />
                  {/* Cardinal labels */}
                  <text x="0" y="-25" textAnchor="middle" fill="#80601f" fontSize="7" fontWeight="900" fontFamily="var(--font-mono)">N</text>
                  <text x="0" y="31" textAnchor="middle" fill="#65758a" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">S</text>
                  <text x="27" y="2" textAnchor="middle" fill="#65758a" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">E</text>
                  <text x="-27" y="2" textAnchor="middle" fill="#65758a" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">W</text>
                  {/* Center dot */}
                  <circle cx="0" cy="0" r="3" fill="rgba(201,164,74,0.8)" />
                  <circle cx="0" cy="0" r="1.5" fill="rgba(255,255,255,0.9)" />
                </g>

                {/* ===== SCALE BAR (bottom-left) ===== */}
                <g transform="translate(24, 556)" pointerEvents="none">
                  <rect x="0" y="0" width="80" height="6" rx="1" fill="#eef3f7" stroke="#cad5df" strokeWidth="0.5" />
                  <rect x="0" y="0" width="40" height="6" rx="1" fill="#dac58a" />
                  <rect x="40" y="0" width="40" height="6" fill="#cbd7e2" />
                  <text x="0" y="-3" fill="#65758a" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">0</text>
                  <text x="80" y="-3" textAnchor="end" fill="#65758a" fontSize="6" fontWeight="700" fontFamily="var(--font-mono)">50m</text>
                  <text x="40" y="14" textAnchor="middle" fill="#65758a" fontSize="5" fontFamily="var(--font-mono)">SCALE REFERENCE</text>
                </g>

                {/* ===== MAP COORDINATES TAG (bottom-right) ===== */}
                <g transform="translate(700, 556)" pointerEvents="none">
                  <rect x="0" y="-8" width="196" height="16" rx="3" fill="#f8fbff" stroke="#dde5ec" strokeWidth="0.5" />
                  <text x="8" y="3" fill="#65758a" fontSize="6.5" fontFamily="var(--font-mono)" fontWeight="600">10.3157° N, 123.8854° E  ·  MANDAUE CAMPUS</text>
                </g>
              </svg>

          </div>
        </div>
      </div>

      {buildingFloorModal && (
        <div className="building-gallery-backdrop" onClick={() => setBuildingFloorModal(null)}>
          <div className="building-gallery-modal" onClick={(event) => event.stopPropagation()}>
            <div className="building-gallery-header">
              <div>
                <span className="nge-floor-modal-code">{buildingFloorModal}</span>
                <h3>Waste Bin Locations</h3>
              </div>
              <div className="building-gallery-header-actions">
                <button
                  type="button"
                  className="building-gallery-back"
                  onClick={() => {
                    setBuildingFloorModal(null)
                    setSelectedMapBuilding('ALL')
                    setSelectedMapFloor('ALL')
                    setActiveFloorLevel(1)
                    setSelectedBuildingFloor('ALL')
                  }}
                >
                  ← Back to All Buildings
                </button>
                <button
                  type="button"
                  className="nge-floor-modal-close"
                  onClick={() => setBuildingFloorModal(null)}
                  aria-label="Close bin gallery"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="building-gallery-floor-tabs">
              {Array.from(
                { length: campusMapData.buildings.find((building) => building.id === buildingFloorModal)?.floors || 1 },
                (_, index) => index + 1
              ).map((floor) => (
                <button
                  key={`gallery-floor-${buildingFloorModal}-${floor}`}
                  type="button"
                  className={selectedBuildingFloor === floor ? 'active' : ''}
                  onClick={() => {
                    setSelectedBuildingFloor(floor)
                    setActiveFloorLevel(floor)
                    setSelectedMapFloor(String(floor))
                  }}
                >
                  Floor {floor}
                </button>
              ))}
            </div>

            <div className="building-bin-gallery-grid">
              {(() => {
                const building = campusMapData.buildings.find((item) => item.id === buildingFloorModal)
                const floors = building?.floors || 1
                const binsPerFloor = buildingBinCounts[buildingFloorModal] || 1
                const visibleFloors = selectedBuildingFloor === 'ALL'
                  ? Array.from({ length: floors }, (_, index) => index + 1)
                  : [selectedBuildingFloor]

                return visibleFloors.flatMap((floor) =>
                  Array.from({ length: binsPerFloor }, (_, index) => (
                    <button
                      type="button"
                      key={`gallery-bin-${buildingFloorModal}-${floor}-${index + 1}`}
                      className="building-bin-photo-card"
                      aria-label={`View ${buildingFloorModal} Floor ${floor} Bin ${index + 1} details`}
                      onClick={() => {
                        setBuildingFloorModal(null)
                        setSelectedMapBin({
                          ...getBinPin(buildingFloorModal, floor, index + 1),
                          source: 'building-gallery',
                        })
                      }}
                    >
                      <img
                        src={getBuildingBinPhoto(buildingFloorModal, floor, index + 1)}
                        alt={`${buildingFloorModal} Floor ${floor} Bin ${index + 1}`}
                      />
                      <div className="building-bin-photo-footer">
                        <strong>Bin {index + 1}</strong>
                        <span>Floor {floor}</span>
                      </div>
                    </button>
                  ))
                )
              })()}
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          GARBAGE CAN PHOTO & PIN LOCATION MODAL (DARK CINEMATIC DESIGN)
      ------------------------------------------------------------- */}
      {selectedMapBin && (
        <div className="sys-modal-backdrop" onClick={() => setSelectedMapBin(null)}>
          <div className="sys-modal-card bin-photo-modal" onClick={(e) => e.stopPropagation()}>
            {/* Top Bar Header */}
            <div className="modal-top">
              <div className="modal-header-left">
                <div className="modal-title-wrap">
                  <h3 className="modal-title">{selectedMapBin.name}</h3>
                  <div className="modal-badges-row">
                    <span className="modal-badge-bldg">{selectedMapBin.buildingId}</span>
                    <span className="modal-badge-floor mono-text">LEVEL {selectedMapBin.floor}</span>
                    <span className="modal-badge-status mono-text">VERIFIED STATION</span>
                  </div>
                </div>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setSelectedMapBin(null)}
                title="Close (Esc)"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="bin-modal-body-grid">
              {/* LEFT COLUMN: REAL PHOTO VIEW */}
              <div className="bin-modal-photo-column">
                <div className="bin-photo-container" onClick={() => setIsPhotoZoomed(true)}>
                  {/* Blueprint Reticle Corners */}
                  <div className="blueprint-reticle top-left"></div>
                  <div className="blueprint-reticle top-right"></div>
                  <div className="blueprint-reticle bottom-left"></div>
                  <div className="blueprint-reticle bottom-right"></div>

                  <img
                    src={selectedBinPhotoUrl}
                    alt={selectedMapBin.name}
                    className="bin-inspection-img"
                  />
                  <div className="photo-overlay-watermark">
                    <span className="watermark-tag mono-text">
                      {storedBinPhoto?.key === selectedBinPhotoKey
                        ? `${selectedWastePeriod === 'lastWeek' ? 'LAST WEEK' : 'THIS WEEK'} // CUSTOM PHOTO`
                        : selectedWastePeriod === 'lastWeek'
                          ? 'LAST WEEK // BIN PHOTO'
                          : 'THIS WEEK // BIN PHOTO'}
                    </span>
                  </div>
                  <input
                    ref={photoUploadInputRef}
                    className="bin-photo-file-input"
                    type="file"
                    accept="image/*"
                    aria-label={`Upload photo for ${selectedMapBin.name}`}
                    onChange={handleBinPhotoUpload}
                  />
                  <button
                    type="button"
                    className="btn-photo-upload"
                    onClick={(event) => {
                      event.stopPropagation()
                      photoUploadInputRef.current?.click()
                    }}
                    disabled={isSavingBinPhoto}
                    title="Upload or replace this bin photo"
                  >
                    <Icons.Camera />
                    <span>
                      {isSavingBinPhoto
                        ? 'Saving Photo...'
                        : `Upload ${selectedWastePeriod === 'lastWeek' ? 'Last Week' : 'This Week'} Photo`}
                    </span>
                  </button>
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
                {binPhotoError && (
                  <p className="bin-photo-upload-error" role="alert">{binPhotoError}</p>
                )}

                {/* 3-STREAM RECEPTACLE COLOR CODING VISUAL */}
                <div className="bin-streams-panel">
                  <div className="streams-header">
                    <span className="streams-title mono-text">OFFICIAL 3-STREAM CIT-U COLOR CODE</span>
                    <span className="streams-sub mono-text">Balcony Corridor Standard</span>
                  </div>
                  <div className="streams-chips-grid">
                    <div className="stream-chip bio">
                      <span className="stream-dot"></span>
                      <div className="stream-info">
                        <strong className="stream-name">Biodegradable</strong>
                        <span className="stream-desc mono-text">Green Receptacle</span>
                      </div>
                    </div>
                    <div className="stream-chip recyclables">
                      <span className="stream-dot"></span>
                      <div className="stream-info">
                        <strong className="stream-name">Recyclables</strong>
                        <span className="stream-desc mono-text">Red · CIT-U Seal</span>
                      </div>
                    </div>
                    <div className="stream-chip residual">
                      <span className="stream-dot"></span>
                      <div className="stream-info">
                        <strong className="stream-name">Residuals</strong>
                        <span className="stream-desc mono-text">Black Receptacle</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PIN CAROUSEL NAVIGATION */}
                <div className="bin-modal-nav-row">
                  <button className="btn-nav-pin" onClick={handlePrevMapBin} title="Previous pin (Left arrow)">
                    <Icons.ChevronLeft />
                    <span>Previous Pin</span>
                  </button>
                  <div className="nav-pin-counter-wrap">
                    <span className="nav-pin-counter mono-text">
                      PIN {selectedMapBin.source === 'building-gallery'
                        ? selectedMapBin.pinIdx
                        : filteredMapPins.findIndex((p) => p.id === selectedMapBin.id) + 1} OF {selectedMapBin.source === 'building-gallery'
                        ? buildingBinCounts[selectedMapBin.buildingId] || 1
                        : filteredMapPins.length}
                    </span>
                    <span className="nav-pin-sub mono-text">USE ← / → KEYS</span>
                  </div>
                  <button className="btn-nav-pin" onClick={handleNextMapBin} title="Next pin (Right arrow)">
                    <span>Next Pin</span>
                    <Icons.ChevronRight />
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: ENHANCED MINIMALIST — Bins 1 & 2 + Floor Gauge + Floor Nav */}
              <div className="bin-modal-info-column bin-modal-info-minimal">

                <div className="bin-waste-update">
                  <div className="bin-waste-update-header">
                    <div className="bin-waste-update-heading">
                      <span className="bin-waste-update-title">WASTE TREND</span>
                      <span className="bin-waste-update-sample">SAMPLE</span>
                    </div>
                    <span className="bin-waste-update-reduction">
                      ↓ {selectedWasteTrend.reduction} percentage points
                    </span>
                  </div>
                  <div
                    className="bin-waste-metrics"
                    aria-label={`Illustrative mixed waste trend from ${selectedWasteTrend.lastWeek} percent last week to ${selectedWasteTrend.thisWeek} percent this week`}
                  >
                    <button
                      type="button"
                      className={`bin-waste-metric ${selectedWastePeriod === 'lastWeek' ? 'selected' : ''}`}
                      onClick={() => setSelectedWastePeriod('lastWeek')}
                      aria-pressed={selectedWastePeriod === 'lastWeek'}
                    >
                      <span>LAST WEEK</span>
                      <strong>{selectedWasteTrend.lastWeek}%</strong>
                    </button>
                    <span className="bin-waste-trend-arrow" aria-hidden="true">→</span>
                    <button
                      type="button"
                      className={`bin-waste-metric current ${selectedWastePeriod === 'thisWeek' ? 'selected' : ''}`}
                      onClick={() => setSelectedWastePeriod('thisWeek')}
                      aria-pressed={selectedWastePeriod === 'thisWeek'}
                    >
                      <span>THIS WEEK</span>
                      <strong>{selectedWasteTrend.thisWeek}%</strong>
                    </button>
                  </div>
                  <p>Better segregation is helping reduce mixed trash.</p>
                  <div className="bin-waste-update-footer">
                    <span className="bin-waste-update-note">Illustrative figures · not live data</span>
                    <time dateTime={selectedBinUpdatedAt.toISOString()}>
                      Viewed {selectedBinUpdatedAt.toLocaleString()}
                    </time>
                  </div>
                </div>

                {/* Architectural Floor Number Badge with Gauge */}
                {(() => {
                  const bldg = campusMapData.buildings.find(b => b.id === selectedMapBin.buildingId)
                  const totalFloors = bldg?.floors || 1
                  const currentFloor = selectedMapBin.floor
                  const allPinsForBuilding = Array.from(
                    { length: totalFloors },
                    (_, index) => getBinPin(selectedMapBin.buildingId, index + 1, selectedMapBin.pinIdx),
                  )

                  return (
                    <>
                      <div className="minimal-floor-badge">
                        <div className="minimal-floor-badge-left">
                          <span className="minimal-floor-label mono-text">BUILDING ELEVATION</span>
                          <div className="minimal-floor-display">
                            <span className="minimal-floor-num">{currentFloor}</span>
                            <div className="minimal-floor-meta">
                              <span className="minimal-floor-text">FLOOR</span>
                              <span className="minimal-floor-of mono-text">OF {totalFloors} {totalFloors === 1 ? 'LEVEL' : 'LEVELS'}</span>
                            </div>
                          </div>
                        </div>

                        {/* Segmented Floor Level Gauge */}
                        <div className="minimal-floor-gauge-col">
                          <span className="gauge-label mono-text">TIER</span>
                          <div className="minimal-floor-gauge">
                            {Array.from({ length: totalFloors }, (_, i) => i + 1).map(fl => (
                              <div
                                key={fl}
                                className={`minimal-gauge-bar ${fl === currentFloor ? 'active' : ''} ${fl < currentFloor ? 'passed' : ''}`}
                                title={`Level ${fl}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Floor Switcher Buttons */}
                      <div className="minimal-floor-switcher">
                        <div className="minimal-switcher-header">
                          <span className="minimal-switcher-label mono-text">SWITCH FLOOR LEVEL</span>
                          <span className="minimal-switcher-hint mono-text">{bldg?.name || selectedMapBin.buildingId}</span>
                        </div>
                        <div className="minimal-floor-btns">
                          {Array.from({ length: totalFloors }, (_, i) => i + 1).map(fl => {
                            const pinOnFloor = allPinsForBuilding.find(p => p.floor === fl)
                            const isCurrent = fl === currentFloor
                            return (
                              <button
                                key={fl}
                                className={`minimal-floor-btn ${isCurrent ? 'active' : ''}`}
                                onClick={() => {
                                  if (pinOnFloor) {
                                    setSelectedMapBin({
                                      ...pinOnFloor,
                                      ...(selectedMapBin.source === 'building-gallery' ? { source: 'building-gallery' } : {}),
                                    })
                                  }
                                  setActiveFloorLevel(fl)
                                }}
                                title={`Switch to Floor ${fl}`}
                              >
                                <span className="floor-btn-prefix">F</span>
                                <span className="floor-btn-num">{fl}</span>
                                {isCurrent && <span className="floor-btn-dot"></span>}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </>
                  )
                })()}

                {/* Close Button */}
                <button
                  className="minimal-close-btn"
                  onClick={() => setSelectedMapBin(null)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                  </svg>
                  <span>Return to Campus Map</span>
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX FULL-SCREEN PHOTO ZOOM MODAL */}
      {isPhotoZoomed && selectedMapBin && (
        <div className="photo-lightbox-backdrop" onClick={() => setIsPhotoZoomed(false)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <div className="lightbox-info">
                <span className="lightbox-tag mono-text">{selectedMapBin.id}</span>
                <span className="lightbox-title font-bold">{selectedMapBin.name}</span>
                <span className="lightbox-sub mono-text">{selectedMapBin.buildingName} · Floor {selectedMapBin.floor} · {selectedMapBin.wing}</span>
              </div>
              <button className="lightbox-close-btn" onClick={() => setIsPhotoZoomed(false)} title="Close Preview (Esc)">
                ✕ Close
              </button>
            </div>
            <div className="lightbox-img-wrapper">
              <img
                src={selectedBinPhotoUrl}
                alt={selectedMapBin.name}
                className="lightbox-full-img"
              />
            </div>
            <div className="lightbox-footer mono-text">
              {selectedWastePeriod === 'lastWeek'
                ? 'LAST WEEK · BIN PHOTO'
                : 'THIS WEEK · PROVIDED BIN PHOTO'} · 3-STREAM PLACEMENT
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
